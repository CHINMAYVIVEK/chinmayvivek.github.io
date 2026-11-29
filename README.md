# Chinmay Vivek — Portfolio

A single-page engineering portfolio built with Next.js and exported as a static site.

## Local development

Copy `.env.example` to `.env` and fill in the build-time settings. Use the Cal.com event path (not the full URL) for `NEXT_PUBLIC_CALCOM_URL`.

```sh
bun install
bun dev
```

Open [localhost:3000](http://localhost:3000). To build and validate the static export in `out/`, run `bun run build && bun test && bunx tsc --noEmit`.

## Deployment

- **[GitHub Pages](https://chinmayvivek.github.io):** Set **Settings → Pages → Source** to **GitHub Actions**. Add the public build variables to the `github-pages` environment, then push to `main`. Leave the Pages custom domain unset.
- **[chinmayvivek.com](https://chinmayvivek.com):** Run `docker compose up web --build` with `.env` configured. The site is served on port 8080.
