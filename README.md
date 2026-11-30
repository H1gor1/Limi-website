# Limi Website & Update Feed

Static bilingual website (**English** and **Portuguese**) powered by **Cloudflare Workers with Static Assets** for [Limi](https://github.com/H1gor1/Limi).

## Structure

- `public/index.html`, `public/styles.css`, `public/app.js`, `public/_headers`, `public/assets/` — static landing page following Limi's design tokens, interactive threshold preview, OS-aware downloads, and SHA-256 verification panel.
- `src/worker.js` — Cloudflare Worker serving `/updates/latest.json` (with 5-minute edge cache + CORS) and `/download/{windows,linux,macos}` redirects from the latest GitHub Release of `H1gor1/Limi`, delegating all other requests to `env.ASSETS`.
- `wrangler.toml` — Cloudflare Workers configuration (`name = "limi-website"`, `[assets]` directory `./public`).

## Deploying on Cloudflare Workers (Free Tier)

1. Open the **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Import a repository** and select `H1gor1/Limi-website` (Worker name: `limi-website`).
2. Keep the default deploy command (`npx wrangler deploy`) and leave the build command blank.
3. Bind your custom domain under the **Domains** tab → **Add Domain** (for example `limi.example.com`).
4. In `H1gor1/Limi` (**Settings** → **Secrets and variables** → **Actions** → **Variables**), set:
   - `LIMI_UPDATE_URL` = `https://<your-domain>/updates/latest.json`

## Local preview

```sh
npx wrangler dev
```

## Localized pages and sharing previews

The English page is at `/` and the Brazilian Portuguese page is at `/pt/`. Edit the page structure in `public/index.html`, the copy in `public/copy.mjs`, and the page metadata in `scripts/build-site.mjs`. After editing, regenerate and commit the static pages and sitemap:

```sh
node scripts/build-site.mjs
node scripts/build-site.mjs --check
```

The social images in `public/assets/social-en.jpg` and `public/assets/social-pt.jpg` come from the 1200 × 630 template at `scripts/social-card.html`. Serve the repository root locally and capture that page with `?lang=en` or `?lang=pt` to update them. The public crawler entry points are `/robots.txt`, `/sitemap.xml`, and `/llms.txt`.
