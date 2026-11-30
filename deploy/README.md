# Deployment

Every push to `main` runs [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml):

1. **Lint & build**: `pnpm lint` and `pnpm build` in `nextjs/` (this also runs on pull requests).
2. **Build & push image**: builds `nextjs/Dockerfile` and pushes it to
   `ghcr.io/<owner>/<repo>/web`, tagged with the commit SHA and `latest`.
3. **Deploy**: copies `docker-compose.yml`, `Caddyfile` and `deploy.sh` to the server
   over SSH, then runs `./deploy.sh <sha>` (pull, then `docker compose up -d`).

The stack on the server is Caddy (HTTPS) → Next.js (`WEB_DOMAIN`) and Directus (`CMS_DOMAIN`), with PostGIS behind them.

## One-time server setup

```bash
# as root on the server (Debian/Ubuntu)
curl -fsSL https://get.docker.com | sh
adduser --disabled-password --gecos "" deploy
usermod -aG docker deploy
mkdir -p /srv/cm-bern && chown deploy:deploy /srv/cm-bern

# firewall: only SSH + web
ufw allow OpenSSH && ufw allow 80 && ufw allow 443 && ufw enable
```

Then, as `deploy`:

1. Create `/srv/cm-bern/.env` from [`.env.example`](.env.example) and fill in real values.
2. Make the uploads folder writable by the Directus container (it runs as uid 1000):
   `mkdir -p /srv/cm-bern/directus/{uploads,extensions} && sudo chown -R 1000:1000 /srv/cm-bern/directus`
3. Point the DNS records for `WEB_DOMAIN` and `CMS_DOMAIN` at the server's IP.

## Deploy key

On your machine:

```bash
ssh-keygen -t ed25519 -N "" -C "github-deploy" -f ./cm-bern-deploy
```

- Append `cm-bern-deploy.pub` to `/home/deploy/.ssh/authorized_keys` on the server.
- Get the host key for pinning: `ssh-keyscan -t ed25519 <server-ip>`.
- After adding the secrets below, delete the local key files.

## GitHub settings

Go to **Settings → Environments → New environment** and name it `production`. Optionally restrict it to the `main` branch. Add these **environment secrets**:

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
- **Directus schema:** schema changes live in the database and are *not* deployed by CI.
  Use `npx directus schema snapshot` / `schema apply` to move them between environments.
