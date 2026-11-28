# Limi Website & Update Feed

Static bilingual website (**English** and **Portuguese**) plus Cloudflare Pages Functions for [Limi](https://github.com/H1gor1/Limi).

## Structure

- `index.html`, `styles.css`, `app.js` — landing page following Limi's design tokens, interactive threshold preview, OS-aware downloads, and SHA-256 verification panel.
- `functions/updates/latest.json.js` — serves `/updates/latest.json` from the latest GitHub Release of `H1gor1/Limi` with 5-minute edge caching and CORS headers.
- `functions/download/[platform].js` — redirects `/download/windows`, `/download/linux`, and `/download/macos` to the corresponding GitHub Release installer.
- `_headers` & `wrangler.toml` — security headers and Cloudflare Pages configuration.

## Deploying on Cloudflare Pages (Free Tier)

1. Open the **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** and select `H1gor1/Limi-website`.
2. Use these build settings:
   - **Production branch**: `main`
   - **Framework preset**: `None`
   - **Build command**: *(empty)*
   - **Build output directory**: `.`
3. Bind your custom domain under **Custom domains** (for example `limi.example.com`).
4. In `H1gor1/Limi` (**Settings** → **Secrets and variables** → **Actions** → **Variables**), set:
   - `LIMI_UPDATE_URL` = `https://<your-domain>/updates/latest.json`

## Local preview

```sh
npx wrangler pages dev .
```
