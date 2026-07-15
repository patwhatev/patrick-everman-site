# Personal Site

Next.js static site deployed to GitHub Pages.

## Install

```bash
npm install
```

## Develop

```bash
npm run dev
```

Opens at [http://localhost:3000](http://localhost:3000). The page hot-reloads as you edit.

## Build

```bash
npm run build
```

Outputs a static export to `./out/`. To preview the built output locally:

```bash
npx serve out
```

> Note: the `NEXT_PUBLIC_BASE_PATH` env var must be set when building for GitHub Pages (the CI workflow sets this automatically). Leave it unset for local builds.

## Deploy

Deployment is automatic — pushing to `main` triggers the GitHub Actions workflow (`.github/workflows/deploy.yml`), which builds and publishes to GitHub Pages.

To trigger a deploy manually without a code change, use the GitHub UI: **Actions → Deploy to GitHub Pages → Run workflow**.
