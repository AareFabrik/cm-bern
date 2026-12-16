# Deployment

Every push to `main` runs [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml):

1. **Lint & build**: `pnpm lint` and `pnpm build` in `nextjs/` (this also runs on pull requests).
2. **Build & push image**: builds `nextjs/Dockerfile` and pushes it to
   `ghcr.io/<owner>/<repo>/web`, tagged with the commit SHA and `latest`.
3. **Deploy**: copies `docker-compose.yml` and `deploy.sh` to the server
   over SSH, then runs `./deploy.sh <sha>` (pull, then `docker compose up -d`).

On the server, the host's **nginx** terminates HTTPS (certificates from certbot) and proxies to the containers. The containers only listen on localhost:

```
internet ─▶ nginx :443 ─┬─▶ 127.0.0.1:3000  web (Next.js)
                        └─▶ 127.0.0.1:8055  directus ─▶ DB (PostGIS, 127.0.0.1:5433)
```

## One-time server setup

```bash
# as root on the server (Debian/Ubuntu)
curl -fsSL https://get.docker.com | sh
adduser --disabled-password --gecos "" deploy
usermod -aG docker deploy
mkdir -p /srv/cm-bern && chown deploy:deploy /srv/cm-bern

# nginx + certbot (skip what's already installed)
apt update && apt install -y nginx certbot python3-certbot-nginx

# firewall: only SSH + web
ufw allow OpenSSH && ufw allow 'Nginx Full' && ufw enable
```

> On Debian, run these from a root login shell (`su -`, not plain `su`). Otherwise `/usr/sbin` is missing from `PATH` and `adduser`/`usermod`/`ufw` aren't found.

Then, as `deploy`:

1. Create `/srv/cm-bern/.env` from [`.env.example`](.env.example) and fill in real values.
2. Make the uploads folder writable by the Directus container (it runs as uid 1000):
   `mkdir -p /srv/cm-bern/directus/{uploads,extensions} && sudo chown -R 1000:1000 /srv/cm-bern/directus`
3. Point the DNS records for the website domain and the CMS domain (`CMS_DOMAIN`) at the server's IP.

## nginx + HTTPS (once, as root)

[`nginx/cm-bern.conf`](nginx/cm-bern.conf) proxies the website to `127.0.0.1:3000` and Directus to `127.0.0.1:8055`. Copy it to the server, e.g. `scp deploy/nginx/cm-bern.conf root@<server>:/etc/nginx/sites-available/`. Then:

```bash
cd /etc/nginx/sites-available
sed -i 's/cms\.example\.ch/cms.YOURDOMAIN.ch/; s/example\.ch/YOURDOMAIN.ch/' cm-bern.conf
ln -s /etc/nginx/sites-available/cm-bern.conf /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx

# Get certificates. certbot edits cm-bern.conf to add HTTPS and the HTTP→HTTPS redirect.
certbot --nginx -d YOURDOMAIN.ch -d cms.YOURDOMAIN.ch
```

certbot installs a timer that renews certificates automatically (check it with `systemctl list-timers | grep certbot`).

Notes:
- DNS must already point at the server before running certbot.
- If ports 3000 or 8055 are already used on the server, set `WEB_PORT` / `DIRECTUS_PORT` in `.env` and change the `proxy_pass` lines to match.
- If `nginx -t` reports a duplicate `map` for `$connection_upgrade`, another site already defines it. Delete the `map { … }` block from `cm-bern.conf`.
- The config is installed by hand and is **not** updated by CI. Re-copy it when it changes in the repo.
- **Upload route in nginx (existing installs only):** certbot edits the installed site file, so on a server
  that already runs this site, add the `location ~ ^/rides/[0-9]+/upload$` block from
  `deploy/nginx/cm-bern.conf` to `/etc/nginx/sites-available/cm-bern.conf` by hand (in the HTTPS server block
  of the website), then `nginx -t && systemctl reload nginx`. A fresh install copies the full conf and has it already.

## Deploy key

On your machine:

```bash
ssh-keygen -t ed25519 -N "" -C "github-deploy" -f ./cm-bern-deploy
```

- Append `cm-bern-deploy.pub` to `/home/deploy/.ssh/authorized_keys` on the server.
- Get the host key for pinning: `ssh-keyscan -t ed25519 <server-ip>`.
- After adding the secrets below, delete the local key files.

## GitHub settings

Go to **Settings → Environments → New environment** and name it `prod`. Optionally restrict it to the `main` branch. Add these **environment secrets**:

| Secret            | Value                                             |
| ----------------- | ------------------------------------------------- |
| `SSH_HOST`        | server IP or hostname                             |
| `SSH_USER`        | `deploy`                                          |
| `SSH_PORT`        | optional, defaults to 22                          |
| `SSH_PRIVATE_KEY` | contents of `cm-bern-deploy` (the private key)    |
| `SSH_KNOWN_HOSTS` | output of `ssh-keyscan` above                     |

Add these as **repository variables** (Settings → Secrets and variables → Actions → Variables). Both the build job and the image job need them, and those jobs don't run in the `production` environment:

| Variable             | Value                                                                 |
| -------------------- | --------------------------------------------------------------------- |
| `NEXT_PUBLIC_BE_URL` | public Directus URL, e.g. `https://cms.example.ch`. It is baked into the build, so changing it needs a new build |
| `NEXT_PUBLIC_SITE_URL` | optional, defaults to `https://www.cm-bern.ch`. Public website URL used for canonical links, the sitemap, robots.txt and link previews. Also baked into the build |
| `DEPLOY_PATH`        | optional, defaults to `/srv/cm-bern`                                  |

`DIRECTUS_API_KEY` is a runtime secret. It lives only in the server's `.env` and never in GitHub.

The workflow logs into GHCR on the server with the run's short-lived `GITHUB_TOKEN`, so no registry password is stored there.

## Day-to-day

- **Roll back:** on the server, run
  `cd /srv/cm-bern && IMAGE_REPO=ghcr.io/<owner>/<repo>/web ./deploy.sh <older-sha>`,
  or re-run an older deploy job in the GitHub Actions tab. If the image is private, run `docker login ghcr.io` first.
- **Logs:** `docker compose --env-file .env --env-file image.env logs -f web`
- **DB access:** Postgres only listens on the server's localhost. Use a tunnel:
  `ssh -L 5433:localhost:5433 deploy@<server>`
- **Directus schema:** the data model lives in [`directus/schema.yaml`](../directus/schema.yaml).
  Each deploy runs `directus schema apply` with it, so prod matches the file.
  Change the model locally, then update the file and commit it:
  ```bash
  docker exec cm-bern-directus-1 npx directus schema snapshot --yes --format yaml /tmp/schema.yaml
  docker cp cm-bern-directus-1:/tmp/schema.yaml directus/schema.yaml
  ```
  Don't change collections or fields in the prod admin UI: the next deploy reverts anything not in the file.
  Roles, policies, permissions and content are not part of the snapshot. Set those up in prod by hand.
  The policy of the user behind `DIRECTUS_API_KEY` needs **create** on `contact_messages` (no read needed),
  otherwise the contact form on `/kontakt` fails with a 403.
- **Poster orders (`poster_orders`):** orders from `/poster`. The collection and the "Neue Posterbestellung" mail flow
  come with the deploy. The policy of the `DIRECTUS_API_KEY` user needs **create** on `poster_orders` (no read needed);
  until it is set, every order fails with a 403 and the visitor sees an error. The collection only exists after the
  deploy, so set the policy right after it. Mails go to `UPLOAD_NOTIFY_EMAIL`, like those for visitor uploads.
  Set `status` to "Geliefert" after a delivery.
  The flow "Posterbestellung bestätigen" mails a confirmation to the customer. Its text mentions delivery around New Year,
  so update it in `directus/flows.json` when that no longer fits. Don't put the name, address or note into that mail:
  anyone can enter someone else's address in the form, and free text would let them send spam in our name.
- **Directus flows:** flows and their operations live in [`directus/flows.json`](../directus/flows.json).
  Each deploy replaces all flows on prod with that file and restarts Directus.
  After changing flows in the local admin, run `./directus/export-flows.sh` and commit `flows.json`.
  Flows edited only in the prod admin are lost on the next deploy.
- **Visitor uploads (`ride_submissions`):** the collection comes with the schema. Do this setup in Directus
  **before deploying the change that adds uploads**, otherwise every upload fails. After changing `.env`, recreate
  the containers (`docker compose up -d`) so the new variables take effect.
  1. File Library → folder "Einsendungen"; put its id into `DIRECTUS_UPLOAD_FOLDER` in `.env`.
  2. Policy of the `DIRECTUS_API_KEY` user: `ride_submissions` create (fields `ride`, `file`, `consent`, `credit`) and read (admins can edit or clear `credit` before approving);
     `directus_files` create, **read (at least `id`, `type`)** and delete, with delete filtered to
     `uploaded_by = $CURRENT_USER`. Without read on `directus_files`, Directus answers the file upload with an
     empty response and uploads fail with a 500.
  3. Email: set the `EMAIL_*`, `UPLOAD_NOTIFY_EMAIL` and `FLOWS_ENV_ALLOW_LIST` variables in `.env`, otherwise the
     "Neue Einsendung" mails are not sent.
  4. The `ride_submissions.file` relation must have on-delete **CASCADE** and `date_created` must exist (special
     `date-created`). Both come with `directus/schema.yaml` once it is exported with these settings. Deleting a
     file removes its entry only because of that cascade.
  5. Admins approve uploads by setting `status` to "Freigegeben".
