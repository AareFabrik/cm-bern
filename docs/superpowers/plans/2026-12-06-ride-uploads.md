# Visitor Ride Uploads Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Visitors upload images and videos on a ride page; they appear in the ride gallery after a Directus admin approves them.

> **Superseded in parts (final review).** The code blocks below show the first iteration. As built: the browser sends the **raw file** (`Content-Type` = MIME type, `X-Filename` header); the server builds the multipart body itself (folder, title, one file part) and posts to `/files?fields=id,type`; there is no `prepareFile`/PATCH step and no `directus_files` update permission (needs create, read `id`/`type`, delete own); the allow-list has no SVG/HEIC (HEIC is converted to JPEG in the browser); media is served with `nosniff`; `createRateLimiter` takes weights (`allow(key, weight, now, { dryRun })`) with per-client 30 uploads and 2 GB per hour plus a global 10 GB per hour, `clientKey` groups IPv6 by /64; `nextjs/server-wrapper.js` raises Node's `requestTimeout` to 30 minutes. See the spec's "Changes during implementation" and the code for the current form.

**Architecture:** A Next.js route handler (`POST /rides/[id]/upload`) validates each request and streams the raw file body, wrapped in a server-built multipart body, to Directus `/files` with the server's API key, then records a `pending` item in a new Directus collection `ride_submissions`. A Directus Flow emails admins. Approved submissions are loaded with the ride and served through the existing media route and gallery.

**Tech Stack:** Next.js 16.2.4 (App Router, route handlers), React 19, Directus 11.17 (Postgres), nginx, Vitest (new, tests only).

**Spec:** `docs/superpowers/specs/2026-12-06-ride-uploads-design.md`

## Global Constraints

- All UI copy is German (Swiss spelling, "ss" not "ß"), matching the existing site.
- Max file size: **200 MB** per file (`200 * 1024 * 1024` bytes); nginx body limit **210M** on the upload route.
- Rate limit: **30 uploads per client IP per hour**, in memory.
- Images resized in the browser to max **2560 px** on the long side, **JPEG quality 0.85**.
- Uploads only for **published rides that have started** (ride `timestamp` ≤ now).
- Uploads are anonymous, with an optional uploader name (`credit`, max 80, shown as "Hochgeladen von: <name>"). Required consent checkbox.
- The Directus API key never reaches the browser. Directus gets no public permissions.
- `nextjs/AGENTS.md`: this Next.js version differs from training data — read the relevant guide in `nextjs/node_modules/next/dist/docs/` before writing route handler code.
- Error messages (exact text):
  - closed: `Für diese Ausfahrt sind keine Uploads möglich.`
  - consent: `Bitte bestätige die Einwilligung.`
  - tooLarge: `Die Datei ist grösser als 200 MB.`
  - type: `Nur Bilder und Videos sind möglich.`
  - rateLimit: `Zu viele Uploads. Bitte versuche es später nochmals.`
  - failed: `Der Upload hat nicht geklappt. Bitte versuche es später nochmals.`
- Commits end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## File Structure

| File | Responsibility |
| --- | --- |
| `nextjs/vitest.config.ts` (new) | Test runner config with `@/` alias |
| `nextjs/lib/uploads.ts` (new) | Pure upload rules: limits, messages, request check, media type check. Safe for client and server |
| `nextjs/lib/rateLimit.ts` (new) | In-memory sliding-window rate limiter |
| `nextjs/lib/rides.ts` (modify) | Load approved submissions into ride media; `getRideTimestamp`; export Directus URL/auth helpers |
| `nextjs/lib/directusUpload.ts` (new) | Server-only Directus calls for uploads: stream file in a server-built multipart body, delete, create submission |
| `nextjs/app/rides/[id]/upload/route.ts` (new) | The upload endpoint |
| `nextjs/app/rides/[id]/uploadClient.ts` (new) | Browser helpers: resize image, XHR upload with progress |
| `nextjs/app/rides/[id]/RideUploadForm.tsx` + `.module.css` (new) | Upload form UI |
| `nextjs/app/rides/[id]/page.tsx`, `ride.module.css` (modify) | Render the upload section |
| `nextjs/app/rides/[id]/RideGallery.tsx`, `.module.css` (modify) | "Eingesendet" badge and alt texts |
| `directus/schema.yaml` (modify, via snapshot) | `ride_submissions` collection |
| `directus/flows.json` (modify, via export) | "Neue Einsendung" email flow |
| `deploy/nginx/cm-bern.conf`, `deploy/docker-compose.yml`, `deploy/.env.example`, `deploy/README.md` (modify) | Upload limits, env, manual setup docs |

---

### Task 1: Test runner and upload rules

**Files:**
- Create: `nextjs/vitest.config.ts`
- Create: `nextjs/lib/uploads.ts`
- Test: `nextjs/lib/uploads.test.ts`
- Modify: `nextjs/package.json` (script + dev dependency)

**Interfaces:**
- Produces:
  - `MAX_UPLOAD_BYTES: number`
  - `UPLOAD_MESSAGES: { closed; consent; tooLarge; type; rateLimit; failed }` (strings)
  - `isRideOpenForUploads(timestamp: string, now?: Date): boolean`
  - `isMediaType(type: string | null | undefined): boolean`
  - `type UploadCheck = { ok: true } | { ok: false; status: number; message: string } | { ok: "discard" }`
  - `checkUploadRequest(input: { rideTimestamp: string | null; consent: string | null; honeypot: string | null; contentLength: string | null; now?: Date }): UploadCheck`

- [ ] **Step 1: Install dependencies and Vitest**

```bash
cd nextjs && pnpm install && pnpm add -D vitest@3.2.4
```

Add to `nextjs/package.json` `scripts`: `"test": "vitest run"`.

Create `nextjs/vitest.config.ts`:

```ts
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    // Same alias as tsconfig.json ("@/*" → "./*").
    alias: { "@": fileURLToPath(new URL(".", import.meta.url)) },
  },
  test: {
    include: ["**/*.test.ts"],
    exclude: ["node_modules/**", ".next/**"],
  },
});
```

- [ ] **Step 2: Write the failing tests** — `nextjs/lib/uploads.test.ts`

```ts
import { describe, expect, it } from "vitest";
import { checkUploadRequest, isMediaType, isRideOpenForUploads, MAX_UPLOAD_BYTES, UPLOAD_MESSAGES } from "./uploads";

const now = new Date("2026-07-31T20:00:00Z");
const started = "2026-07-31T17:15:00Z";
const valid = { rideTimestamp: started, consent: "1", honeypot: null, contentLength: "1000", now };

describe("isRideOpenForUploads", () => {
  it("is open once the ride has started", () => {
    expect(isRideOpenForUploads(started, now)).toBe(true);
    expect(isRideOpenForUploads(now.toISOString(), now)).toBe(true);
  });
  it("is closed before the start", () => {
    expect(isRideOpenForUploads("2026-08-28T17:15:00Z", now)).toBe(false);
  });
});

describe("isMediaType", () => {
  it("accepts images and videos only", () => {
    expect(isMediaType("image/jpeg")).toBe(true);
    expect(isMediaType("video/mp4")).toBe(true);
    expect(isMediaType("application/pdf")).toBe(false);
    expect(isMediaType(null)).toBe(false);
    expect(isMediaType(undefined)).toBe(false);
  });
});

describe("checkUploadRequest", () => {
  it("accepts a valid request", () => {
    expect(checkUploadRequest(valid)).toEqual({ ok: true });
  });
  it("rejects unknown or future rides with 404", () => {
    expect(checkUploadRequest({ ...valid, rideTimestamp: null })).toEqual({ ok: false, status: 404, message: UPLOAD_MESSAGES.closed });
    expect(checkUploadRequest({ ...valid, rideTimestamp: "2026-08-28T17:15:00Z" })).toEqual({ ok: false, status: 404, message: UPLOAD_MESSAGES.closed });
  });
  it("discards requests with a filled honeypot", () => {
    expect(checkUploadRequest({ ...valid, honeypot: "http://spam" })).toEqual({ ok: "discard" });
  });
  it("requires consent", () => {
    expect(checkUploadRequest({ ...valid, consent: null })).toEqual({ ok: false, status: 400, message: UPLOAD_MESSAGES.consent });
  });
  it("requires a content length", () => {
    expect(checkUploadRequest({ ...valid, contentLength: null })).toEqual({ ok: false, status: 411, message: UPLOAD_MESSAGES.failed });
    expect(checkUploadRequest({ ...valid, contentLength: "abc" })).toEqual({ ok: false, status: 411, message: UPLOAD_MESSAGES.failed });
  });
  it("rejects bodies over the limit plus multipart overhead", () => {
    expect(checkUploadRequest({ ...valid, contentLength: String(MAX_UPLOAD_BYTES + 10_000) }).ok).toBe(true);
    expect(checkUploadRequest({ ...valid, contentLength: String(MAX_UPLOAD_BYTES + 1024 * 1024) })).toEqual({ ok: false, status: 413, message: UPLOAD_MESSAGES.tooLarge });
  });
});
```

- [ ] **Step 3: Run to verify failure**

Run: `cd nextjs && pnpm test`
Expected: FAIL — cannot resolve `./uploads`.

- [ ] **Step 4: Implement** — `nextjs/lib/uploads.ts`

```ts
// Rules for visitor uploads of ride images and videos. Pure functions without server access,
// so both the upload route and the upload form use them.

export const MAX_UPLOAD_BYTES = 200 * 1024 * 1024;

/** Room for the multipart boundary and part headers around the file. */
const MULTIPART_OVERHEAD = 64 * 1024;

export const UPLOAD_MESSAGES = {
  closed: "Für diese Ausfahrt sind keine Uploads möglich.",
  consent: "Bitte bestätige die Einwilligung.",
  tooLarge: "Die Datei ist grösser als 200 MB.",
  type: "Nur Bilder und Videos sind möglich.",
  rateLimit: "Zu viele Uploads. Bitte versuche es später nochmals.",
  failed: "Der Upload hat nicht geklappt. Bitte versuche es später nochmals.",
} as const;

/** Uploads open when the ride starts: before that there's nothing to photograph. */
export function isRideOpenForUploads(timestamp: string, now = new Date()): boolean {
  return new Date(timestamp).getTime() <= now.getTime();
}

export function isMediaType(type: string | null | undefined): boolean {
  return !!type && (type.startsWith("image/") || type.startsWith("video/"));
}

export type UploadCheck =
  | { ok: true }
  | { ok: false; status: number; message: string }
  /** A bot filled in the hidden field: answer as if it worked, store nothing. */
  | { ok: "discard" };

export function checkUploadRequest(input: {
  rideTimestamp: string | null;
  consent: string | null;
  honeypot: string | null;
  contentLength: string | null;
  now?: Date;
}): UploadCheck {
  if (!input.rideTimestamp || !isRideOpenForUploads(input.rideTimestamp, input.now)) {
    return { ok: false, status: 404, message: UPLOAD_MESSAGES.closed };
  }
  if (input.honeypot) return { ok: "discard" };
  if (input.consent !== "1") return { ok: false, status: 400, message: UPLOAD_MESSAGES.consent };

  const length = Number(input.contentLength);
  if (!input.contentLength || !Number.isFinite(length) || length <= 0) {
    return { ok: false, status: 411, message: UPLOAD_MESSAGES.failed };
  }
  if (length > MAX_UPLOAD_BYTES + MULTIPART_OVERHEAD) {
    return { ok: false, status: 413, message: UPLOAD_MESSAGES.tooLarge };
  }
  return { ok: true };
}
```

- [ ] **Step 5: Run to verify pass**

Run: `cd nextjs && pnpm test`
Expected: all tests in `lib/uploads.test.ts` PASS.

- [ ] **Step 6: Commit**

```bash
git add nextjs/package.json nextjs/pnpm-lock.yaml nextjs/vitest.config.ts nextjs/lib/uploads.ts nextjs/lib/uploads.test.ts
git commit -m "Add upload rules for visitor ride media, with Vitest

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 2: Rate limiter

**Files:**
- Create: `nextjs/lib/rateLimit.ts`
- Test: `nextjs/lib/rateLimit.test.ts`

**Interfaces:**
- Produces: `createRateLimiter(options: { limit: number; windowMs: number }): (key: string, weight?: number, now?: number, options?: { dryRun?: boolean }) => boolean` (plus `maxKeys`, and `clientKey(ip)`) — returns `true` if the weighted hit is allowed (and counts it unless `dryRun`), `false` if over the limit.

- [ ] **Step 1: Write the failing test** — `nextjs/lib/rateLimit.test.ts`

```ts
import { describe, expect, it } from "vitest";
import { createRateLimiter } from "./rateLimit";

describe("createRateLimiter", () => {
  it("allows up to the limit per key within the window", () => {
    const allow = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect(allow("a", 0)).toBe(true);
    expect(allow("a", 10)).toBe(true);
    expect(allow("a", 20)).toBe(false);
    expect(allow("b", 20)).toBe(true);
  });
  it("allows again once old hits leave the window", () => {
    const allow = createRateLimiter({ limit: 1, windowMs: 1000 });
    expect(allow("a", 0)).toBe(true);
    expect(allow("a", 999)).toBe(false);
    expect(allow("a", 1000)).toBe(true);
  });
  it("does not count refused hits", () => {
    const allow = createRateLimiter({ limit: 1, windowMs: 1000 });
    allow("a", 0);
    allow("a", 500);
    expect(allow("a", 1000)).toBe(true);
  });
});
```

- [ ] **Step 2: Run to verify failure**

Run: `cd nextjs && pnpm test lib/rateLimit.test.ts`
Expected: FAIL — cannot resolve `./rateLimit`.

- [ ] **Step 3: Implement** — `nextjs/lib/rateLimit.ts`

```ts
// In-memory sliding-window rate limiter. Enough for the single web container in production;
// counts reset when the server restarts.

const MAX_KEYS = 10_000;

export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const hits = new Map<string, number[]>();

  return function allow(key: string, now = Date.now()): boolean {
    const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
    const allowed = recent.length < limit;
    if (allowed) recent.push(now);
    hits.set(key, recent);

    // Forget idle keys so the map can't grow without bound.
    if (hits.size > MAX_KEYS) {
      for (const [k, times] of hits) {
        if (times.every((time) => now - time >= windowMs)) hits.delete(k);
      }
    }
    return allowed;
  };
}
```

- [ ] **Step 4: Run to verify pass**

Run: `cd nextjs && pnpm test`
Expected: all tests PASS.

- [ ] **Step 5: Commit**

```bash
git add nextjs/lib/rateLimit.ts nextjs/lib/rateLimit.test.ts
git commit -m "Add an in-memory rate limiter for uploads

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 3: Directus collection, folder and permissions

No code; configures local Directus and exports the schema. **Run Directus from the main checkout** (`/Users/Rawsix/Documents/_Arbeit/cm-bern`), which has the local `.env`; the worktree has none. Copy exported files into the worktree.

**Files:**
- Modify: `directus/schema.yaml` (via snapshot)
- Modify: `deploy/README.md` (manual prod setup)

**Interfaces:**
- Produces (used by Tasks 4, 5, 8): collection `ride_submissions` with fields `id` (integer), `status` (string: `pending` | `approved` | `rejected`, default `pending`), `ride` (M2O → `critical_maps`), `file` (M2O → `directus_files`, uuid), `consent` (boolean), `credit` (string, max 80, optional), `date_created` (timestamp). File folder "Einsendungen" whose id goes into env `DIRECTUS_UPLOAD_FOLDER`.

- [ ] **Step 1: Start local Directus** (main checkout): `docker compose up -d`, open http://localhost:8055/admin.

- [ ] **Step 2: Create collection `ride_submissions`** (Settings → Data Model → Create Collection). Primary key: auto-increment integer `id`. Optional system fields: enable only **Date Created** (`date_created`). Collection settings: icon `add_photo_alternate`, note `Bilder und Videos, die Besucher:innen auf der Website hochgeladen haben`, archive field `status` with archive value `rejected`, unarchive value `pending`, display template `{{ride.timestamp}} – {{status}}`.

- [ ] **Step 3: Add fields**
  - `status`: Dropdown, string, required, default `pending`; choices `pending`/"Zu prüfen", `approved`/"Freigegeben", `rejected`/"Abgelehnt"; display: Labels (pending orange, approved green, rejected grey).
  - `ride`: Many-to-One → `critical_maps`, required, display template `{{timestamp}}`; relation on delete of the ride: **Delete** (cascade).
  - `file`: File (single file), required, display: Image; relation on delete of the file: **Delete** (cascade, so deleting a rejected file also removes its entry).
  - `consent`: Boolean (toggle), required, default `false`, label "Einwilligung bestätigt".
  - `credit`: Input, string, max length 80, optional, label "Hochgeladen von", note "Vom Uploader angegeben; vor der Freigabe prüfen".
  - Layout of the collection list: table with columns `file`, `ride`, `status`, `credit`, `date_created`, sorted by `date_created` descending.

- [ ] **Step 4: Create folder** File Library → New Folder "Einsendungen". Copy its id from the URL (`/admin/files/folders/<id>`) into `nextjs/.env.local` (main checkout and worktree) as `DIRECTUS_UPLOAD_FOLDER=<id>`.

- [ ] **Step 5: Permissions** (Settings → Access Policies → the policy of the user whose static token is `DIRECTUS_API_KEY`):
  - `ride_submissions`: **Create** with field permissions `ride`, `file`, `consent`, `credit` only (not `status`); **Read** all fields.
  - `directus_files`: **Create** all fields; **Delete** with item filter `uploaded_by` `_eq` `$CURRENT_USER`; **Read** at least `id`, `type` (already needed for the gallery). No update permission.

- [ ] **Step 6: Verify with curl** (main checkout; replace `$KEY` with the local API key, `$RIDE` with a published past ride id)

```bash
curl -s -H "Authorization: Bearer $KEY" -F "file=@/path/to/test.jpg" http://localhost:8055/files | head -c 300
```
Expected: JSON with `data.id`. Then:
```bash
curl -s -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" -d '{"ride":'$RIDE',"file":"<file id>","consent":true}' http://localhost:8055/items/ride_submissions
```
Expected: `data.status` is `pending`. And trying to set status is refused:
```bash
curl -s -o /dev/null -w "%{http_code}\n" -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" -d '{"ride":'$RIDE',"file":"<file id>","consent":true,"status":"approved"}' http://localhost:8055/items/ride_submissions
```
Expected: `403`. Delete the test entry and file in the admin afterwards.

- [ ] **Step 7: Export schema**

```bash
cd /Users/Rawsix/Documents/_Arbeit/cm-bern
docker compose exec directus npx directus schema snapshot --yes --format yaml /tmp/schema.yaml
docker compose cp directus:/tmp/schema.yaml .claude/worktrees/user-ride-image-uploads-2fc7d0/directus/schema.yaml
cd .claude/worktrees/user-ride-image-uploads-2fc7d0 && git diff --stat directus/schema.yaml
```
Expected: only additions for `ride_submissions` (collection, fields, two relations). If the diff contains unrelated changes from the local DB, revert those hunks so only `ride_submissions` is added.

- [ ] **Step 8: Document prod setup** — append to `deploy/README.md` under the Directus section:

```markdown
- **Visitor uploads (`ride_submissions`):** the collection comes with the schema. Set up by hand once in prod:
  1. File Library → folder "Einsendungen"; put its id into `DIRECTUS_UPLOAD_FOLDER` in `.env`.
  2. Policy of the `DIRECTUS_API_KEY` user: `ride_submissions` create (fields `ride`, `file`, `consent`, `credit`) and read;
     `directus_files` create, read (`id`, `type`) and delete filtered to `uploaded_by = $CURRENT_USER`.
  3. Admins approve uploads by setting `status` to "Freigegeben". Deleting a file also deletes its entry.
```

- [ ] **Step 9: Commit**

```bash
git add directus/schema.yaml deploy/README.md
git commit -m "Add the ride_submissions collection for visitor uploads

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 4: Load approved submissions with a ride

**Files:**
- Modify: `nextjs/lib/rides.ts`
- Test: `nextjs/lib/rides.test.ts`

**Interfaces:**
- Consumes: collection `ride_submissions` (Task 3).
- Produces:
  - `RideMedia` gains `submitted: boolean`.
  - `toSubmissionMedia(rows: { file: DirectusFile | null }[]): RideMedia[]` (exported for tests; `title` is always `null`, `submitted: true`; non-media files dropped).
  - `getRide` returns `media` = own files then approved submissions.
  - `getRideFile(rideId, fileId)` also finds approved submission files.
  - `getRideTimestamp(rideId: number): Promise<string | null>` — timestamp of a published ride.
  - `directusEndpoint(path: string): string` and `authHeaders(): HeadersInit` exported.

- [ ] **Step 1: Write the failing test** — `nextjs/lib/rides.test.ts`

```ts
import { describe, expect, it } from "vitest";
import { toSubmissionMedia } from "./rides";

describe("toSubmissionMedia", () => {
  it("maps approved submission files to gallery media", () => {
    expect(
      toSubmissionMedia([
        { file: { id: "a", type: "image/jpeg", title: "Einsendung Critical Mass Juli 2026", width: 800, height: 600 } },
        { file: { id: "b", type: "video/mp4", title: null, width: null, height: null } },
      ]),
    ).toEqual([
      { id: "a", kind: "image", type: "image/jpeg", title: null, width: 800, height: 600, submitted: true },
      { id: "b", kind: "video", type: "video/mp4", title: null, width: null, height: null, submitted: true },
    ]);
  });
  it("drops missing and non-media files", () => {
    expect(toSubmissionMedia([{ file: null }, { file: { id: "c", type: "application/pdf" } }])).toEqual([]);
  });
});
```

- [ ] **Step 2: Run to verify failure**

Run: `cd nextjs && pnpm test lib/rides.test.ts`
Expected: FAIL — `toSubmissionMedia` is not exported.

- [ ] **Step 3: Implement in `nextjs/lib/rides.ts`**

a) Add `submitted` to `RideMedia`:

```ts
export type RideMedia = {
  id: string;
  kind: "image" | "video";
  /** MIME type, e.g. image/jpeg or video/mp4. */
  type: string;
  title: string | null;
  width: number | null;
  height: number | null;
  /** Uploaded by a visitor and approved in Directus (collection `ride_submissions`). */
  submitted: boolean;
};
```

b) Export `DirectusFile` (change `type DirectusFile` to `export type DirectusFile`), export `authHeaders` (`export function authHeaders()`), and add below it:

```ts
/** Full Directus URL for an API path, e.g. "/files". */
export function directusEndpoint(path: string): string {
  return `${DIRECTUS_URL}${path}`;
}
```

c) Replace `toMedia` with a shared per-file mapper:

```ts
function fileToMedia(file: DirectusFile | null | undefined, submitted: boolean): RideMedia[] {
  const kind = toMediaKind(file?.type ?? null);
  if (!file || !kind) return [];
  return [
    {
      id: file.id,
      kind,
      type: file.type!,
      // Visitor uploads get a generic title in Directus; the gallery writes its own alt text.
      title: submitted ? null : file.title?.trim() || null,
      width: file.width ?? null,
      height: file.height ?? null,
      submitted,
    },
  ];
}

function toMedia(files: DirectusRide["files"]): RideMedia[] {
  return (files ?? []).flatMap(({ directus_files_id: file }) => fileToMedia(file, false));
}

/** Gallery media of approved visitor uploads. */
export function toSubmissionMedia(rows: { file: DirectusFile | null }[]): RideMedia[] {
  return rows.flatMap(({ file }) => fileToMedia(file, true));
}
```

d) Add the submissions query after `queryRides`:

```ts
/** Approved visitor uploads of a ride, oldest first. Empty on any error. */
async function getApprovedSubmissions(rideId: number, withDetails: boolean): Promise<RideMedia[]> {
  const fields = ["file.id", "file.type", ...(withDetails ? ["file.title", "file.width", "file.height"] : [])];
  const query = new URLSearchParams({
    "filter[ride][_eq]": String(rideId),
    "filter[status][_eq]": "approved",
    sort: "date_created",
    limit: "-1",
    fields: fields.join(","),
  });
  try {
    const response = await directusFetch(`/items/ride_submissions?${query}`);
    if (!response.ok) {
      console.error(`Directus submissions request failed: ${response.status}`);
      return [];
    }
    const json = (await response.json()) as { data: { file: DirectusFile | null }[] };
    return toSubmissionMedia(json.data);
  } catch (error) {
    console.error("Directus submissions request failed:", error);
    return [];
  }
}
```

e) Update `getRide`, `getRideFiles`, and add `getRideTimestamp`:

```ts
export async function getRide(id: number): Promise<RideWithRoute | null> {
  const [[ride], submissions] = await Promise.all([
    queryRides({
      "filter[id][_eq]": String(id),
      limit: "1",
      fields: [...RIDE_FIELDS, ...MEDIA_FIELDS, "tracks"].join(","),
    }),
    getApprovedSubmissions(id, true),
  ]);
  return ride
    ? { ...toRide(ride), route: toRoute(ride.tracks), media: [...toMedia(ride.files), ...submissions] }
    : null;
}

/** The images and videos of a published ride, including approved uploads (without titles and sizes). */
async function getRideFiles(rideId: number): Promise<RideMedia[]> {
  const [[ride], submissions] = await Promise.all([
    queryRides({
      "filter[id][_eq]": String(rideId),
      limit: "1",
      fields: "files.directus_files_id.id,files.directus_files_id.type",
    }),
    getApprovedSubmissions(rideId, false),
  ]);
  // Uploads only count for rides that are published.
  return ride ? [...toMedia(ride.files), ...submissions] : [];
}

/** Start time of a published ride, or null if it doesn't exist or isn't published. */
export async function getRideTimestamp(rideId: number): Promise<string | null> {
  const [ride] = await queryRides({ "filter[id][_eq]": String(rideId), limit: "1", fields: "id,timestamp" });
  return ride?.timestamp ?? null;
}
```

`getFlyerId` must keep using only the ride's own images: change it to

```ts
export async function getFlyerId(rideId: number): Promise<string | null> {
  return (await getRideFiles(rideId)).find((media) => media.kind === "image" && !media.submitted)?.id ?? null;
}
```

- [ ] **Step 4: Run tests and type check**

Run: `cd nextjs && pnpm test && npx tsc --noEmit`
Expected: tests PASS, no type errors (fix any other `RideMedia` construction sites the compiler reports by adding `submitted: false`).

- [ ] **Step 5: Commit**

```bash
git add nextjs/lib/rides.ts nextjs/lib/rides.test.ts
git commit -m "Show approved visitor uploads in a ride's media

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 5: Upload endpoint

**Files:**
- Create: `nextjs/lib/directusUpload.ts`
- Test: `nextjs/lib/directusUpload.test.ts`
- Create: `nextjs/app/rides/[id]/upload/route.ts`

**Interfaces:**
- Consumes: `checkUploadRequest`, `isMediaType`, `UPLOAD_MESSAGES` (Task 1); `createRateLimiter` (Task 2); `getRideTimestamp`, `directusEndpoint`, `authHeaders`, `directusFetch` (Task 4); `formatMonth(date: Date | string): string` from `@/lib/format`.
- Produces: `POST /rides/[id]/upload?consent=1[&website=…]`, raw file body (`Content-Type` = MIME type, `X-Filename` = URI-encoded name); the server builds the multipart request for Directus. Responds `201 {"ok":true}` or `{"ok":false,"message":"…"}` with status 400/404/411/413/415/429/500.

- [ ] **Step 1: Read the Next.js route handler docs**

Run: `ls nextjs/node_modules/next/dist/docs/` and read the route handler guide (search: `grep -ril "route handler" nextjs/node_modules/next/dist/docs | head`). Confirm `RouteContext<"/rides/[id]/upload">` typing and that route handlers have no default request body size limit (search docs for `bodySizeLimit` and `proxyClientMaxBodySize`; the project has no `proxy.ts`/`middleware.ts`).

- [ ] **Step 2: Write the failing test** — `nextjs/lib/directusUpload.test.ts`

```ts
import { describe, expect, it } from "vitest";
import { parseUploadedFiles } from "./directusUpload";

describe("parseUploadedFiles", () => {
  it("reads a single uploaded file", () => {
    expect(parseUploadedFiles({ data: { id: "a", type: "image/png" } })).toEqual([{ id: "a", type: "image/png" }]);
  });
  it("reads several uploaded files", () => {
    expect(parseUploadedFiles({ data: [{ id: "a", type: null }, { id: "b", type: "video/mp4" }] })).toEqual([
      { id: "a", type: null },
      { id: "b", type: "video/mp4" },
    ]);
  });
  it("ignores malformed responses", () => {
    expect(parseUploadedFiles(null)).toEqual([]);
    expect(parseUploadedFiles({ data: [null, { type: "x" }] })).toEqual([]);
  });
});
```

- [ ] **Step 3: Run to verify failure**

Run: `cd nextjs && pnpm test lib/directusUpload.test.ts`
Expected: FAIL — cannot resolve `./directusUpload`.

- [ ] **Step 4: Implement** — `nextjs/lib/directusUpload.ts`

```ts
// Server-side Directus calls for visitor uploads. Uses the API key: import only from route handlers.

import { authHeaders, directusEndpoint, directusFetch } from "@/lib/rides";

export type UploadedFile = { id: string; type: string | null };

type RawFile = { id?: unknown; type?: unknown };

/** Directus answers POST /files with one object for one file, an array for several. */
export function parseUploadedFiles(json: unknown): UploadedFile[] {
  const data = (json as { data?: unknown } | null)?.data;
  const list = Array.isArray(data) ? data : data ? [data] : [];
  return list.flatMap((item) => {
    const file = (item ?? {}) as RawFile;
    return typeof file.id === "string" ? [{ id: file.id, type: typeof file.type === "string" ? file.type : null }] : [];
  });
}

/** Passes the browser's multipart body unchanged to Directus, without buffering it. */
export async function streamToDirectus(body: ReadableStream<Uint8Array>, contentType: string): Promise<UploadedFile[]> {
  // Node's fetch needs `duplex` for a streamed body; the DOM RequestInit type doesn't list it.
  const init: RequestInit & { duplex: "half" } = {
    method: "POST",
    body,
    duplex: "half",
    cache: "no-store",
    headers: { ...authHeaders(), "Content-Type": contentType },
  };
  const response = await fetch(directusEndpoint("/files"), init);
  if (!response.ok) throw new Error(`Directus upload responded ${response.status}: ${await response.text()}`);
  return parseUploadedFiles(await response.json());
}

const noStore = { cache: "no-store", next: undefined } as const;

/** Moves a new file into the "Einsendungen" folder and names it. */
export async function prepareFile(fileId: string, title: string): Promise<void> {
  const folder = process.env.DIRECTUS_UPLOAD_FOLDER;
  if (!folder) console.warn("DIRECTUS_UPLOAD_FOLDER is not set; upload stays in the root folder.");
  const response = await directusFetch(`/files/${encodeURIComponent(fileId)}`, {
    ...noStore,
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(folder ? { title, folder } : { title }),
  });
  if (!response.ok) throw new Error(`Directus file update responded ${response.status}: ${await response.text()}`);
}

/** Records the upload for review; its status starts as `pending`. */
export async function createSubmission(rideId: number, fileId: string): Promise<void> {
  const response = await directusFetch("/items/ride_submissions", {
    ...noStore,
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ride: rideId, file: fileId, consent: true }),
  });
  if (!response.ok) throw new Error(`Directus submission responded ${response.status}: ${await response.text()}`);
}

/** Deletes uploaded files again. Logs failures instead of throwing: it's cleanup. */
export async function deleteFiles(fileIds: string[]): Promise<void> {
  await Promise.all(
    fileIds.map(async (id) => {
      try {
        const response = await directusFetch(`/files/${encodeURIComponent(id)}`, { ...noStore, method: "DELETE" });
        if (!response.ok) console.error(`Deleting upload ${id} failed: ${response.status}`);
      } catch (error) {
        console.error(`Deleting upload ${id} failed:`, error);
      }
    }),
  );
}
```

- [ ] **Step 5: Run tests**

Run: `cd nextjs && pnpm test`
Expected: all PASS.

- [ ] **Step 6: Implement the route** — `nextjs/app/rides/[id]/upload/route.ts`

```ts
import { createSubmission, deleteFiles, prepareFile, streamToDirectus } from "@/lib/directusUpload";
import { formatMonth } from "@/lib/format";
import { createRateLimiter } from "@/lib/rateLimit";
import { getRideTimestamp } from "@/lib/rides";
import { checkUploadRequest, isMediaType, UPLOAD_MESSAGES } from "@/lib/uploads";

// Visitor uploads of ride images and videos. Each request carries one file, which is streamed
// to Directus and recorded as a pending `ride_submissions` item for an admin to approve.

const allowUpload = createRateLimiter({ limit: 30, windowMs: 60 * 60 * 1000 });

function reply(status: number, message?: string) {
  return Response.json(message ? { ok: false, message } : { ok: true }, { status });
}

/** nginx sets X-Real-IP; X-Forwarded-For is the fallback for other proxies. */
function clientIp(request: Request): string {
  return (
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    "unknown"
  );
}

export async function POST(request: Request, ctx: RouteContext<"/rides/[id]/upload">) {
  const { id } = await ctx.params;
  const rideId = Number(id);
  const params = new URL(request.url).searchParams;
  const timestamp = Number.isInteger(rideId) ? await getRideTimestamp(rideId) : null;

  const check = checkUploadRequest({
    rideTimestamp: timestamp,
    consent: params.get("consent"),
    honeypot: params.get("website"),
    contentLength: request.headers.get("content-length"),
  });
  if (check.ok === "discard") return reply(201);
  if (!check.ok) return reply(check.status, check.message);

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.startsWith("multipart/form-data") || !request.body) return reply(400, UPLOAD_MESSAGES.failed);
  if (!allowUpload(clientIp(request))) return reply(429, UPLOAD_MESSAGES.rateLimit);

  let files;
  try {
    files = await streamToDirectus(request.body, contentType);
  } catch (error) {
    console.error("Upload to Directus failed:", error);
    return reply(500, UPLOAD_MESSAGES.failed);
  }

  // One file per request; anything else the body carried is removed again.
  const [file, ...extra] = files;
  if (!file || !isMediaType(file.type)) {
    await deleteFiles(files.map((f) => f.id));
    return reply(415, UPLOAD_MESSAGES.type);
  }
  try {
    if (extra.length > 0) await deleteFiles(extra.map((f) => f.id));
    await prepareFile(file.id, `Einsendung Critical Mass ${formatMonth(timestamp!)}`);
    await createSubmission(rideId, file.id);
  } catch (error) {
    console.error("Recording upload failed:", error);
    await deleteFiles([file.id]);
    return reply(500, UPLOAD_MESSAGES.failed);
  }
  return reply(201);
}
```

- [ ] **Step 7: Manual check with curl** (Directus running from main checkout, worktree dev server: `cd nextjs && pnpm dev`; `$RIDE` = published past ride, `$FUTURE` = published future ride)

```bash
curl -s -w " %{http_code}\n" -F "file=@/path/to/test.jpg" "http://localhost:3000/rides/$RIDE/upload?consent=1"
```
Expected: `{"ok":true} 201`; a pending entry in `ride_submissions`, file in folder "Einsendungen" titled "Einsendung Critical Mass …".
```bash
curl -s -w " %{http_code}\n" -F "file=@/path/to/test.jpg" "http://localhost:3000/rides/$RIDE/upload"
curl -s -w " %{http_code}\n" -F "file=@/path/to/test.jpg" "http://localhost:3000/rides/$FUTURE/upload?consent=1"
curl -s -w " %{http_code}\n" -F "file=@/path/to/some.pdf" "http://localhost:3000/rides/$RIDE/upload?consent=1"
curl -s -w " %{http_code}\n" -F "file=@/path/to/test.jpg" "http://localhost:3000/rides/$RIDE/upload?consent=1&website=x"
```
Expected in order: 400 consent message; 404 closed message; 415 type message and no PDF left in Directus; 201 and **no** new entry. Then `curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/rides/$RIDE/media/<pending file id>` → `404`.

- [ ] **Step 8: Commit**

```bash
git add nextjs/lib/directusUpload.ts nextjs/lib/directusUpload.test.ts "nextjs/app/rides/[id]/upload/route.ts"
git commit -m "Add the upload endpoint for visitor ride media

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 6: Upload form on the ride page

**Files:**
- Create: `nextjs/app/rides/[id]/uploadClient.ts`
- Create: `nextjs/app/rides/[id]/RideUploadForm.tsx`
- Create: `nextjs/app/rides/[id]/RideUploadForm.module.css`
- Modify: `nextjs/app/rides/[id]/page.tsx`, `nextjs/app/rides/[id]/ride.module.css`

**Interfaces:**
- Consumes: `MAX_UPLOAD_BYTES`, `UPLOAD_MESSAGES`, `isMediaType`, `isRideOpenForUploads` (Task 1); endpoint from Task 5.
- Produces: `resizeImage(file: File): Promise<File>`; `uploadFile(rideId: number, file: File, honeypot: string, onProgress: (fraction: number) => void): Promise<string | null>` (null = success, else German message); default export `RideUploadForm({ rideId }: { rideId: number })`.

- [ ] **Step 1: Browser helpers** — `nextjs/app/rides/[id]/uploadClient.ts`

```ts
// Browser-side helpers for the ride upload form.

import { UPLOAD_MESSAGES } from "@/lib/uploads";

const MAX_EDGE = 2560;
const JPEG_QUALITY = 0.85;
/** Formats the browser can redraw; others (GIF, SVG, …) are uploaded unchanged. */
const RESIZABLE = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];

/** Shrinks large photos to MAX_EDGE as JPEG. Returns the original if it's small or can't be drawn. */
export async function resizeImage(file: File): Promise<File> {
  if (!RESIZABLE.includes(file.type)) return file;
  try {
    const bitmap = await createImageBitmap(file); // applies EXIF orientation
    const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
    if (scale === 1 && file.type !== "image/heic" && file.type !== "image/heif") {
      bitmap.close();
      return file;
    }
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const context = canvas.getContext("2d");
    if (!context) return file;
    context.fillStyle = "#fff"; // JPEG has no transparency
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", JPEG_QUALITY));
    if (!blob) return file;
    return new File([blob], `${file.name.replace(/\.[^.]+$/, "")}.jpg`, { type: "image/jpeg" });
  } catch {
    return file;
  }
}

/** Uploads one file with progress. Resolves to null on success, otherwise a message to show. */
export function uploadFile(
  rideId: number,
  file: File,
  honeypot: string,
  onProgress: (fraction: number) => void,
): Promise<string | null> {
  return new Promise((resolve) => {
    const body = new FormData();
    body.append("file", file, file.name);
    const query = new URLSearchParams({ consent: "1" });
    if (honeypot) query.set("website", honeypot);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", `/rides/${rideId}/upload?${query}`);
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(event.loaded / event.total);
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) return resolve(null);
      // nginx answers 413 with HTML, not JSON.
      if (xhr.status === 413) return resolve(UPLOAD_MESSAGES.tooLarge);
      try {
        resolve((JSON.parse(xhr.responseText) as { message?: string }).message ?? UPLOAD_MESSAGES.failed);
      } catch {
        resolve(UPLOAD_MESSAGES.failed);
      }
    };
    xhr.onerror = () => resolve(UPLOAD_MESSAGES.failed);
    xhr.send(body);
  });
}
```

- [ ] **Step 2: Form component** — `nextjs/app/rides/[id]/RideUploadForm.tsx`

```tsx
"use client";

import { useRef, useState, type FormEvent } from "react";
import { isMediaType, MAX_UPLOAD_BYTES, UPLOAD_MESSAGES } from "@/lib/uploads";
import { resizeImage, uploadFile } from "./uploadClient";
import styles from "./RideUploadForm.module.css";

type Item = {
  key: string;
  name: string;
  state: "waiting" | "uploading" | "done" | "error";
  progress: number;
  message?: string;
};

const STATE_LABELS: Record<Item["state"], string> = {
  waiting: "Wartet",
  uploading: "Wird hochgeladen…",
  done: "Hochgeladen",
  error: "Fehler",
};

/** Lets visitors send their own images and videos of a ride for review. */
export default function RideUploadForm({ rideId }: { rideId: number }) {
  const [items, setItems] = useState<Item[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const update = (key: string, patch: Partial<Item>) =>
    setItems((list) => list.map((item) => (item.key === key ? { ...item, ...patch } : item)));

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const files = form.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
    if (files.length === 0) return setError("Bitte wähle mindestens eine Datei aus.");
    if (form.get("consent") !== "on") return setError(UPLOAD_MESSAGES.consent);

    setError(null);
    setBusy(true);
    const honeypot = String(form.get("website") ?? "");
    const batch = Date.now();
    const queue = files.map((file, i) => ({ key: `${batch}-${i}`, file }));
    setItems(queue.map(({ key, file }) => ({ key, name: file.name, state: "waiting", progress: 0 })));

    // One after another, so a slow connection isn't split across several large videos.
    for (const { key, file } of queue) {
      if (!isMediaType(file.type)) {
        update(key, { state: "error", message: UPLOAD_MESSAGES.type });
        continue;
      }
      update(key, { state: "uploading" });
      const prepared = file.type.startsWith("image/") ? await resizeImage(file) : file;
      if (prepared.size > MAX_UPLOAD_BYTES) {
        update(key, { state: "error", message: UPLOAD_MESSAGES.tooLarge });
        continue;
      }
      const message = await uploadFile(rideId, prepared, honeypot, (progress) => update(key, { progress }));
      update(key, message ? { state: "error", message } : { state: "done", progress: 1 });
    }

    setBusy(false);
    formRef.current?.reset();
  }

  const anyDone = items.some((item) => item.state === "done");

  return (
    <div className={styles.wrapper}>
      <p className={styles.intro}>
        Warst du dabei? Schick uns deine Bilder und Videos. Nach einer kurzen Prüfung erscheinen sie hier in der
        Galerie.
      </p>

      <form ref={formRef} className={styles.form} onSubmit={onSubmit}>
        <label className={styles.field}>
          <span>Bilder und Videos (max. 200 MB pro Datei)</span>
          <input type="file" name="files" accept="image/*,video/*" multiple disabled={busy} />
        </label>

        <label className={styles.consent}>
          <input type="checkbox" name="consent" required disabled={busy} />
          <span>
            Ich habe diese Bilder und Videos selbst aufgenommen, und die erkennbaren Personen sind mit der
            Veröffentlichung einverstanden.
          </span>
        </label>

        {/* Spam trap: hidden from people, often filled in by bots. */}
        <div className={styles.trap} aria-hidden>
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        <button type="submit" className={styles.submit} disabled={busy}>
          {busy ? "Wird hochgeladen…" : "Hochladen"}
        </button>
      </form>

      {items.length > 0 && (
        <ul className={styles.list} aria-live="polite">
          {items.map((item) => (
            <li key={item.key} className={styles.item} data-state={item.state}>
              <span className={styles.name}>{item.name}</span>
              <progress max={1} value={item.progress} aria-label={`Fortschritt ${item.name}`} />
              <span className={styles.state}>{item.message ?? STATE_LABELS[item.state]}</span>
            </li>
          ))}
        </ul>
      )}

      {anyDone && !busy && (
        <p className={styles.thanks} role="status">
          Danke! Deine Bilder werden nach einer kurzen Prüfung angezeigt.
        </p>
      )}
    </div>
  );
}
```

- [ ] **Step 3: Styles** — `nextjs/app/rides/[id]/RideUploadForm.module.css`. Look at `nextjs/app/kontakt/kontakt.module.css` first and reuse its look (inputs with `border: var(--edge)`, `.submit`, `.trap`, `.error`) so both forms match:

```css
/* Visitor upload form on /rides/[id]. Mirrors the contact form's look. */

.wrapper {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 40rem;
}

.intro {
  line-height: 1.5;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.25rem;
  background: var(--surface);
  border: var(--edge);
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  font-weight: 600;
}

.field input {
  font: inherit;
  font-weight: 400;
}

.consent {
  display: flex;
  gap: 0.6rem;
  align-items: flex-start;
  line-height: 1.4;
}

.consent input {
  margin-top: 0.2rem;
  flex-shrink: 0;
}

/* Spam trap: off-screen, not display:none (some bots skip hidden fields). */
.trap {
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.error {
  color: var(--accent);
  font-weight: 600;
}

.submit {
  align-self: flex-start;
  padding: 0.7rem 1.4rem;
  font: inherit;
  font-weight: 700;
  color: var(--surface);
  background: var(--ink);
  border: var(--edge);
  cursor: pointer;
}

.submit:disabled {
  opacity: 0.6;
  cursor: progress;
}

.list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0;
  list-style: none;
}

.item {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 8rem;
  gap: 0.25rem 0.75rem;
  align-items: center;
}

.name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.item progress {
  width: 100%;
}

.state {
  grid-column: 1 / -1;
  font-size: 0.9rem;
}

.item[data-state="error"] .state {
  color: var(--accent);
  font-weight: 600;
}

.thanks {
  font-weight: 700;
}
```

If `kontakt.module.css` uses different variable names for these roles (e.g. not `--surface`/`--ink`/`--accent`), use the ones it uses.

- [ ] **Step 4: Render on the ride page**

In `nextjs/app/rides/[id]/page.tsx` add imports:

```tsx
import { isRideOpenForUploads } from "@/lib/uploads";
import RideUploadForm from "./RideUploadForm";
```

and insert between the closing `</div>` of `styles.layout` and the route `<section>`:

```tsx
        {isRideOpenForUploads(ride.timestamp) && (
          <section className={styles.uploadSection} aria-labelledby="upload-title">
            <h2 id="upload-title" className={styles.sectionTitle}>
              Deine Bilder & Videos
            </h2>
            <RideUploadForm rideId={ride.id} />
          </section>
        )}
```

In `nextjs/app/rides/[id]/ride.module.css` after `.routeSection`:

```css
.uploadSection {
  composes: routeSection;
}
```

- [ ] **Step 5: Lint, type check, try it**

Run: `cd nextjs && pnpm lint && npx tsc --noEmit`
Expected: no errors.

With `pnpm dev`, open a past ride page in the browser pane: the section shows; a future ride page doesn't show it. Upload a large JPEG (> 2560 px) and a short MP4 with consent ticked: both reach "Hochgeladen" with progress, the thanks message appears, and Directus has two pending entries; the image in Directus is ≤ 2560 px. Submitting without consent shows the browser's required-field hint; without files shows "Bitte wähle mindestens eine Datei aus." Check at 375 px width: no horizontal scroll.

- [ ] **Step 6: Commit**

```bash
git add "nextjs/app/rides/[id]/uploadClient.ts" "nextjs/app/rides/[id]/RideUploadForm.tsx" "nextjs/app/rides/[id]/RideUploadForm.module.css" "nextjs/app/rides/[id]/page.tsx" "nextjs/app/rides/[id]/ride.module.css"
git commit -m "Let visitors upload images and videos on a ride page

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 7: Mark approved uploads in the gallery

**Files:**
- Modify: `nextjs/app/rides/[id]/RideGallery.tsx`, `nextjs/app/rides/[id]/RideGallery.module.css`

**Interfaces:**
- Consumes: `RideMedia.submitted` (Task 4).

- [ ] **Step 1: Alt texts** — in `RideGallery.tsx` replace `altText` with:

```tsx
function altText(file: RideMedia, index: number, label: string) {
  const kind = file.kind === "video" ? "Video" : "Bild";
  if (file.submitted) return `Eingesendetes ${kind} ${index + 1} der ${label}`;
  if (file.title) return file.title;
  if (index === 0 && file.kind === "image") return `Flyer der ${label}`;
  return `${kind} ${index + 1} der ${label}`;
}
```

- [ ] **Step 2: Badge on the stage** — inside `<div className={styles.stage}>`, right after the video/image conditional and before `{multiple && (`:

```tsx
        {current.submitted && <span className={styles.badge}>Eingesendet</span>}
```

- [ ] **Step 3: Badge on thumbnails** — inside each thumbnail `<button>`, after the video/image conditional:

```tsx
                {file.submitted && <span className={`${styles.badge} ${styles.thumbBadge}`} aria-hidden="true">Eingesendet</span>}
```

- [ ] **Step 4: Styles** — append to `RideGallery.module.css` (check `.thumb` has `position: relative`; add it if not):

```css
/* Marks images and videos sent in by visitors. */
.badge {
  position: absolute;
  top: 0.6rem;
  left: 0.6rem;
  padding: 0.2rem 0.5rem;
  font-size: 0.8rem;
  font-weight: 700;
  color: #121212;
  background: rgba(255, 255, 255, 0.9);
  pointer-events: none;
}

.thumbBadge {
  top: 0.2rem;
  left: 0.2rem;
  padding: 0.05rem 0.3rem;
  font-size: 0.6rem;
}
```

- [ ] **Step 5: Verify**

Run: `cd nextjs && pnpm lint && npx tsc --noEmit`. In Directus set one pending upload from Task 6 to "Freigegeben"; within 60 s reload the ride page: it appears after the official media with the badge (stage and thumbnail), opens in the lightbox, and the flyer (first image) is unchanged. The still-pending upload is not shown and its media URL returns 404.

- [ ] **Step 6: Commit**

```bash
git add "nextjs/app/rides/[id]/RideGallery.tsx" "nextjs/app/rides/[id]/RideGallery.module.css"
git commit -m "Mark visitor uploads in the ride gallery

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 8: Email admins about new uploads

**Files:**
- Modify: `directus/flows.json` (via `directus/export-flows.sh`)
- Modify: `deploy/.env.example`

**Interfaces:**
- Consumes: collection `ride_submissions` (Task 3). Env on Directus: `UPLOAD_NOTIFY_EMAIL`, `PUBLIC_URL`, `FLOWS_ENV_ALLOW_LIST`, `EMAIL_*`.

- [ ] **Step 1: Local email setup** — in the main checkout's `.env` add:

```bash
FLOWS_ENV_ALLOW_LIST=UPLOAD_NOTIFY_EMAIL,PUBLIC_URL
UPLOAD_NOTIFY_EMAIL=you@example.ch
PUBLIC_URL=http://localhost:8055
EMAIL_FROM=no-reply@example.ch
EMAIL_TRANSPORT=smtp
EMAIL_SMTP_HOST=host.docker.internal
EMAIL_SMTP_PORT=1025
```

For a local inbox, ask the user before starting Mailpit (`docker run -d -p 1025:1025 -p 8025:8025 axllent/mailpit`, UI at http://localhost:8025). Without it, check the flow's Logs panel instead. Restart Directus: `docker compose up -d directus`.

- [ ] **Step 2: Create the flow** in the admin (Settings → Flows → Create):
  - Name "Neue Einsendung", icon `add_photo_alternate`, description "Mail an das Team bei neuen Uploads von der Website".
  - Trigger: **Event Hook**, type **Action (Non-Blocking)**, scope `items.create`, collection `ride_submissions`.
  - Operation **Send Email**, key `notify_admins`:
    - To: `{{$env.UPLOAD_NOTIFY_EMAIL}}`
    - Subject: `Neue Einsendung auf der Website`
    - Type: Markdown, body:

```markdown
Jemand hat ein Bild oder Video zu einer Critical Mass hochgeladen.

Bitte prüfen und auf «Freigegeben» oder «Abgelehnt» setzen:
{{$env.PUBLIC_URL}}/admin/content/ride_submissions/{{$trigger.key}}
```

- [ ] **Step 3: Verify** — upload a file through the ride page (Task 6). Expected: one email in Mailpit (or a successful run in the flow's Logs) with a link that opens the new entry.

- [ ] **Step 4: Export flows**

```bash
cd /Users/Rawsix/Documents/_Arbeit/cm-bern && ./directus/export-flows.sh
cp directus/flows.json .claude/worktrees/user-ride-image-uploads-2fc7d0/directus/flows.json
cd .claude/worktrees/user-ride-image-uploads-2fc7d0 && git diff --stat directus/flows.json
```
Expected: only the new flow and its operation are added. Read `directus/export-flows.sh` first to confirm where it writes; adjust the copy if it writes elsewhere.

- [ ] **Step 5: Document env** — append to `deploy/.env.example`:

```bash
# Email (Directus): used to notify the team about visitor uploads
EMAIL_FROM=no-reply@example.ch
EMAIL_TRANSPORT=smtp
EMAIL_SMTP_HOST=smtp.example.ch
EMAIL_SMTP_PORT=587
EMAIL_SMTP_USER=
EMAIL_SMTP_PASSWORD=
# Who gets the "Neue Einsendung" mail (comma-separated)
UPLOAD_NOTIFY_EMAIL=team@example.ch
# Lets flows read these variables
FLOWS_ENV_ALLOW_LIST=UPLOAD_NOTIFY_EMAIL,PUBLIC_URL
```

- [ ] **Step 6: Commit**

```bash
git add directus/flows.json deploy/.env.example
git commit -m "Email the team when a visitor uploads ride media

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 9: Deployment configuration

**Files:**
- Modify: `deploy/nginx/cm-bern.conf`, `deploy/docker-compose.yml`, `deploy/.env.example`, `deploy/README.md`

- [ ] **Step 1: nginx** — in the website `server` block of `deploy/nginx/cm-bern.conf`, before `location / {`:

```nginx
    # Visitor uploads of ride images and videos (nextjs/app/rides/[id]/upload/route.ts):
    # large bodies, streamed to the app instead of buffered on disk first.
    location ~ ^/rides/[0-9]+/upload$ {
        client_max_body_size 210M;
        proxy_request_buffering off;
        proxy_read_timeout 300s;
        proxy_send_timeout 300s;
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
```

- [ ] **Step 2: Compose** — in `deploy/docker-compose.yml` under `web.environment` add:

```yaml
      # Directus folder id for visitor uploads ("Einsendungen")
      DIRECTUS_UPLOAD_FOLDER: ${DIRECTUS_UPLOAD_FOLDER}
```

- [ ] **Step 3: Env example** — in `deploy/.env.example` under the Directus section add:

```bash
# Directus folder id of "Einsendungen" (visitor uploads), from /admin/files/folders/<id>
DIRECTUS_UPLOAD_FOLDER=
# Allow 200 MB visitor videos
FILES_MAX_UPLOAD_SIZE=210mb
```

(The website reaches Directus over the Docker network, not through the CMS nginx host, so the CMS host's `client_max_body_size` needs no change.)

- [ ] **Step 4: README** — add to `deploy/README.md` (near the nginx install notes):

```markdown
- **Upload route in nginx:** certbot edits the installed site file, so after pulling this change add the
  `location ~ ^/rides/[0-9]+/upload$` block from `deploy/nginx/cm-bern.conf` to
  `/etc/nginx/sites-available/cm-bern.conf` by hand (in the HTTPS server block of the website), then
  `nginx -t && systemctl reload nginx`.
- **Email:** set the `EMAIL_*`, `UPLOAD_NOTIFY_EMAIL` and `FLOWS_ENV_ALLOW_LIST` variables in `.env`,
  otherwise the "Neue Einsendung" mails are not sent.
```

- [ ] **Step 5: Validate** — `docker compose -f deploy/docker-compose.yml config >/dev/null` with a dummy `WEB_IMAGE=x` env (expected: no error). If `nginx` is installed locally: `nginx -t -c` on a copy is optional; otherwise review the block by eye against the existing `location /`.

- [ ] **Step 6: Commit**

```bash
git add deploy/nginx/cm-bern.conf deploy/docker-compose.yml deploy/.env.example deploy/README.md
git commit -m "Configure nginx, Directus and env for visitor uploads

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 10: Final verification

- [ ] **Step 1:** `cd nextjs && pnpm test && pnpm lint && pnpm build` — all pass.
- [ ] **Step 2:** End-to-end against local Directus with `pnpm dev`: upload an image and a video on a past ride → both pending, not on the page, media URLs 404 → email arrives → approve one in Directus → it shows in the gallery with "Eingesendet" within 60 s → reject the other → still hidden. A 31st upload within an hour from the same machine returns the rate-limit message (test by temporarily lowering the limit, then revert).
- [ ] **Step 3:** Clean up test entries and files in local Directus.
- [ ] **Step 4:** Report which items need manual prod setup (Task 3 Step 8, Task 8 Step 5, Task 9 Step 4).
