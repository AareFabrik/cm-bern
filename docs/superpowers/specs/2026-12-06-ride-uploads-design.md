# Visitor uploads of ride images and videos

Date: 2026-12-06
Status: approved design, awaiting spec review

## Goal

Visitors can upload their own images and videos of a ride on that ride's page. Nothing is
shown publicly until a Directus admin approves it. Approved uploads then appear in the ride's
existing gallery.

## Decisions

- Images **and** videos are accepted.
- Uploads are **anonymous**: no name or credit field. A **required consent checkbox** confirms
  the uploader took the photo/video and the people shown agree to publication.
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
| `date_created` | timestamp, special `date-created` |                                                 |

- Admin list view: sorted by `-date_created`, showing file preview, ride, status.
- New file folder **"Einsendungen"**. Uploaded files are stored there so they stay apart from
  the official ride media. Its id is passed to the website as env `DIRECTUS_UPLOAD_FOLDER`.
- Schema changes go into `directus/schema.yaml` (applied on deploy).
- Permissions are not part of the snapshot and are set by hand in prod (documented in
  `deploy/README.md`): the role behind `DIRECTUS_API_KEY` needs
  - `directus_files`: create; update (`folder`, `title`) and delete, both limited to files the API user uploaded; read
  - `ride_submissions`: create (fields `ride`, `file`, `consent` only — **not** `status`), read

## 2. Upload flow

### Browser (`RideUploadForm`, client component on the ride page)

- Section "Deine Bilder & Videos" below the ride details; shown only for rides that have started
  (start time ≤ now).
- File input (`accept="image/*,video/*"`, multiple), required consent checkbox, hidden honeypot
  field `website` (same pattern as the contact form).
- Images larger than 2560 px on the long side are resized in the browser (canvas → JPEG,
  quality 0.85) before upload. GIF/unsupported formats are sent unchanged.
- Files are uploaded **one request per file** with `XMLHttpRequest` so each shows a progress bar
  and a per-file success/error state.
- Client-side pre-checks (size ≤ 200 MB, image/video type) for fast feedback; the server checks
  again.
- After success: message "Danke! Deine Bilder werden nach einer kurzen Prüfung angezeigt."

### Server (`POST /rides/[id]/upload`, route handler)

Route handler rather than a server action, so the body can be streamed and isn't subject to the
server action body limit.

1. Ride id must be an integer and belong to a published ride that has started → else 404.
2. Query params `consent=1` required → else 400. Honeypot `website` param non-empty →
   respond 200 and discard (pretend success).
3. `Content-Length` header required and ≤ 200 MB (plus small multipart overhead) → else 413.
4. Rate limit: max 30 uploads per client IP (`X-Forwarded-For` first hop from nginx) per hour,
   in-memory sliding window → else 429. In-memory is acceptable: the site runs as one container.
5. Stream `request.body` unchanged to Directus `POST /files` (forwarding the browser's
   `multipart/form-data` content type, `duplex: "half"`) with the API key. The browser sends only
   the `file` part. Since the body is passed through untouched, the server then `PATCH`es the new
   file to set `folder = DIRECTUS_UPLOAD_FOLDER` and `title = "Einsendung <ride date>"`, so
   nothing the browser sends decides where the file lands. If the multipart body contained
   anything other than exactly one file, Directus' response is checked and extra files deleted.
6. If Directus reports a file type not starting with `image/` or `video/` → delete the file,
   respond 415.
7. Create `ride_submissions` item `{ ride, file, consent: true }` (status defaults to `pending`).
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
- Directus env: `FILES_MAX_UPLOAD_SIZE=200mb` (and existing nginx limit for the CMS host raised
  to match if needed).
- New website env `DIRECTUS_UPLOAD_FOLDER` (folder id) in `.env.example` / compose.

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

- Uploader names/credits, editing or deleting own uploads.
- Video transcoding or thumbnail generation (the gallery already uses the first frame).
- Automatic image moderation.
