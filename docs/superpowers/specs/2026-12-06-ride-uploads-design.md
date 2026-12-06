# Visitor uploads of ride images and videos

Date: 2026-12-06
Status: approved design, awaiting spec review

## Goal

Visitors can upload their own images and videos of a ride on that ride's page. Nothing is
shown publicly until a Directus admin approves it. Approved uploads then appear in the ride's
existing gallery.

## Decisions

- Images **and** videos are accepted.
- Uploads are anonymous but may carry an **optional uploader name** (`credit`, max 80 characters),
  shown as "Hochgeladen von: <name>" once approved; admins can edit or clear it before approving.
  A **required consent checkbox** confirms the uploader took the photo/video and the people shown
  agree to publication.
- Admins get an **email for every new upload**, with a link to the entry in Directus.
- Uploads are possible on ride pages of **published rides that have started** (start time ≤ now)
  (no uploads for future rides).

## 1. Data model (Directus)

New collection `ride_submissions`:

| Field          | Type                      | Notes                                                    |
| -------------- | ------------------------- | -------------------------------------------------------- |
| `id`           | integer, auto             |                                                          |
| `status`       | string, dropdown          | `pending` (default), `approved`, `rejected`              |
| `ride`         | M2O → `critical_maps`     | required; on ride delete: delete submission              |
| `file`         | M2O → `directus_files`    | required; file preview shown in the admin form           |
| `consent`      | boolean                   | required, always `true` for website submissions          |
| `credit`       | string, max 80            | optional; name given by the uploader, editable by admins |
| `date_created` | timestamp, special `date-created` |                                                 |

- Admin list view: sorted by `-date_created`, showing file preview, ride, status.
- New file folder **"Einsendungen"**. Uploaded files are stored there so they stay apart from
  the official ride media. Its id is passed to the website as env `DIRECTUS_UPLOAD_FOLDER`.
- Schema changes go into `directus/schema.yaml` (applied on deploy).
- Permissions are not part of the snapshot and are set by hand in prod (documented in
  `deploy/README.md`): the role behind `DIRECTUS_API_KEY` needs
  - `directus_files`: create; read (at least `id`, `type`, needed to read the new file back); delete limited to
    files the API user uploaded (`uploaded_by = $CURRENT_USER`)
  - `ride_submissions`: create (fields `ride`, `file`, `consent`, `credit` only — **not** `status`), read

## 2. Upload flow

### Browser (`RideUploadForm`, client component on the ride page)

- Section "Deine Bilder & Videos" below the ride details; shown only for rides that have started
  (start time ≤ now).
- File input (`accept` = the allow-list plus HEIC/HEIF so they can be picked, multiple), required consent checkbox, hidden honeypot
  field `website` (same pattern as the contact form).
- Images larger than 2560 px on the long side are resized in the browser (canvas → JPEG,
  quality 0.85) before upload. HEIC/HEIF is always converted to JPEG when the browser can decode it;
  otherwise the file is skipped with "Dieses Format kann nicht angezeigt werden. Bitte als JPEG senden."
  GIF/other allowed formats are sent unchanged.
- Files are uploaded **one request per file** with `XMLHttpRequest`. The body is the raw file
  (`Content-Type` = its MIME type, `X-Filename` = URI-encoded name), not multipart. Each shows a progress bar
  and a per-file success/error state.
- Client-side pre-checks (size ≤ 200 MB, allow-listed type) for fast feedback; the server checks
  again.
- After success: message "Danke! Deine Bilder werden nach einer kurzen Prüfung angezeigt."

### Server (`POST /rides/[id]/upload`, route handler)

Route handler rather than a server action, so the body can be streamed and isn't subject to the
server action body limit.

1. Ride id must be an integer and belong to a published ride that has started → else 404.
2. Query params `consent=1` required → else 400. Honeypot `website` param non-empty →
   respond 200 and discard (pretend success).
3. `Content-Length` header required and ≤ 200 MB (plus small overhead) → else 413. The `Content-Type`
   must be on the allow-list (JPEG, PNG, WebP, GIF, AVIF, MP4, QuickTime, WebM; no SVG, no HEIC) → else 415.
4. Rate limits, all checked before any is recorded, using Content-Length as byte weight, in-memory
   sliding window of one hour → else 429: per client 30 uploads and 2 GB; globally 10 GB. The client is
   `X-Real-IP` (fallback first `X-Forwarded-For` hop); IPv6 addresses are grouped by /64, IPv4-mapped
   IPv6 counts as IPv4. The limiter sweeps idle keys once per window and refuses new keys when full.
   In-memory is acceptable: the site runs as one container.
5. The server builds the multipart body itself (`folder = DIRECTUS_UPLOAD_FOLDER`, `title = "Einsendung
   <ride date>"`, then exactly one `file` part with the visitor's bytes piped through, no buffering) and
   posts it to Directus `POST /files?fields=id,type` with the API key. The visitor controls no Directus
   file field. If Directus answers without a file (the policy can't read `directus_files`), the upload
   fails with 500 and is logged.
6. If the stored type isn't on the allow-list → delete the file, respond 415. This is a cheap guard
   only: Directus stores the declared part type and doesn't sniff. The protection is the allow-list,
   `X-Content-Type-Options: nosniff` on served media, and admin review.
7. Create `ride_submissions` item `{ ride, file, consent: true, credit? }` (`credit` only when given; status defaults to `pending`).
   If that fails, delete the file and respond 500.
8. Respond 201 `{ ok: true }`. Error responses carry a German message for the form.

The Directus API key never reaches the browser; Directus needs no public permissions.

## 3. Admin notification and approval

- New Directus Flow "Neue Einsendung" in `directus/flows.json`: trigger *event hook*,
  `items.create` on `ride_submissions` (non-blocking) → *Send Email* operation to the admin
  address(es) with subject "Neue Einsendung für die Critical Mass <date>" and a link
  `<PUBLIC_URL>/admin/content/ride_submissions/<key>`.
- Requires SMTP env on Directus (`EMAIL_TRANSPORT=smtp`, `EMAIL_SMTP_*`, `EMAIL_FROM`); added to
  `deploy/.env.example` and `deploy/docker-compose.yml`, documented in `deploy/README.md`.
- Approving = setting `status` to `approved` in Directus. Rejected entries stay hidden; admins
  may delete their files by hand.

## 4. Showing approved uploads

- `lib/rides.ts`: new `getApprovedSubmissions(rideId)` querying `ride_submissions` with
  `filter[ride][_eq]=<id>&filter[status][_eq]=approved`, sorted by `date_created`, returning
  `RideMedia[]` with a new field `submitted: true`.
- `getRide` appends approved submissions after the ride's own files in `media`.
- `getRideFile` (used by the media route) also finds files of approved submissions, so
  `/rides/[id]/media/[fileId]` serves them; pending/rejected files return 404.
- `RideGallery` shows a small "Eingesendet" badge on submitted items (stage and thumbnail) and
  uses "Eingesendetes Bild/Video n" in alt texts. The flyer logic (first own image) is unchanged.
- Approval shows up after the existing 60 s revalidation.

## 5. Deployment changes

- `deploy/nginx/cm-bern.conf`, website server block: `location ~ ^/rides/[0-9]+/upload$` with
  `client_max_body_size 210M`, `proxy_request_buffering off`, longer `proxy_read_timeout`.
- The web container starts through `nextjs/server-wrapper.js`, which sets Node's `requestTimeout` to
  30 minutes (default 5 minutes would cut off large uploads on slow connections).
- Directus env: `FILES_MAX_UPLOAD_SIZE=200mb` (and existing nginx limit for the CMS host raised
  to match if needed).
- New website env `DIRECTUS_UPLOAD_FOLDER` (folder id) in `.env.example` / compose.

## Changes during implementation

- The browser sends the raw file plus `X-Filename`; the server builds the multipart body. The earlier
  idea (pass the browser's multipart through, then `PATCH` folder/title) is gone, and with it the
  `directus_files` update permission and the `prepareFile` step.
- Allow-list of types instead of `image/*`/`video/*`: no SVG (scripts) and no HEIC/HEIF (browsers can't
  show it, Directus can't thumbnail it). HEIC is converted to JPEG in the browser where possible.
- Optional uploader name: field `credit` (max 80), form field "Dein Name (optional)", header `X-Credit`
  (URI-encoded), cleaned by `sanitizeCredit` on the client, in the upload route and again when loaded; shown as
  "Hochgeladen von: <name>" under the gallery image and in the lightbox. `createSubmission` sends `credit` only
  when set, so a Directus without the field still accepts anonymous uploads.
- Media is served with `X-Content-Type-Options: nosniff`.
- `directus_files` read (`id`, `type`) is required: the upload response is requested with `fields=id,type`.
- Byte limits per client and globally on top of the per-client upload count; IPv6 clients keyed by /64;
  limiter map capped and swept.
- `nextjs/server-wrapper.js` raises Node's request timeout to 30 minutes.

## Error handling

| Case                               | Response | Form message                                              |
| ---------------------------------- | -------- | --------------------------------------------------------- |
| Unknown / future / unpublished ride | 404     | "Für diese Ausfahrt sind keine Uploads möglich."          |
| Consent missing                    | 400      | "Bitte bestätige die Einwilligung."                       |
| Too large                          | 413      | "Die Datei ist grösser als 200 MB."                       |
| Not image/video                    | 415      | "Nur Bilder und Videos sind möglich."                     |
| Rate limit                         | 429      | "Zu viele Uploads. Bitte versuche es später nochmals."    |
| Directus error                     | 500      | "Der Upload hat nicht geklappt. Bitte versuche es später nochmals." |

## Testing

- The project has no test runner yet; add **Vitest** for pure helpers: upload request
  validation (ride date, consent, size), rate limiter, submissions → `RideMedia` mapping.
- Manual end-to-end against local Directus (`docker-compose.yml`): upload an image and a video,
  see them pending in Directus and not on the page or via media URL, approve, see them in the
  gallery; confirm email via a local SMTP catcher (e.g. Mailpit) or Directus logs.
- `pnpm lint` and `pnpm build` pass.

## Out of scope

- Editing or deleting own uploads.
- Video transcoding or thumbnail generation (the gallery already uses the first frame).
- Automatic image moderation.
