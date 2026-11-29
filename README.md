# Chinmay Vivek | Portfolio

Next.js static portfolio. Two deploys from this repo, with no redirects between them.

## Local

```bash
bun install
bun dev
```

Open http://localhost:3000. `bun run build` writes the site to `out/`.

Copy `.env.example` to `.env` and set the link variables before running `bun dev` or `bun run build`. Set `NEXT_PUBLIC_CALCOM_URL` to the Cal.com event path (without `https://cal.com/`) and `NEXT_PUBLIC_CALCOM_NAMESPACE` to the embed namespace. These values are public and compiled into the site at build time.

## Deploy

- **GitHub Pages** → [chinmayvivek.github.io](https://chinmayvivek.github.io). Push to `main`. Pages source is GitHub Actions. The workflow sets `NEXT_PUBLIC_SITE_URL=https://chinmayvivek.github.io`. Do not add a custom domain.
- **Docker** → [chinmayvivek.com](https://chinmayvivek.com). `docker compose up web --build` serves `out/` with nginx on port 8080. The image sets `NEXT_PUBLIC_SITE_URL=https://chinmayvivek.com`. For a direct Docker or Dokploy build, pass the link variables and both Cal.com values as build arguments. Point that domain at this host only.

GitHub Actions requires both Cal.com settings as repository variables. Docker Compose reads them from `.env` or the shell environment.
