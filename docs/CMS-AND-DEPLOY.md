# Sanity CMS + Cloudflare Pages

Static site: posts are pulled from Sanity **at build time** into `src/generated/posts.json`. Visitors never call the Sanity API.

**Target live origin:** set `VITE_SITE_URL` to the final domain (e.g. `https://radaragency.sa`) after DNS is on Cloudflare.

Rebuild delay after Publish is expected. Draft preview is out of scope for launch.

## Account ownership (do this first)

1. Create **Sanity** and **Cloudflare** under the **owner’s company email**.
2. Invite your agency login as **Admin** on both.
3. Prefer a **public** Sanity dataset with **public-safe post fields only** (no private notes, emails, or contracts in documents).

## 1. Sanity

1. Create a project (free plan).
2. Copy project id into `.env` / Cloudflare env (see `.env.example`).
3. Dataset: `production` (public).
4. Locally:

```bash
npm run studio
```

5. Create bilingual posts (Arabic + English). Body supports:
   - rich text
   - **image** blocks with **alt text**
   - **YouTube embed** blocks (URL only — do **not** upload video files)
   - **table** blocks (plain-text cells; first row renders as header)

## 2. Cloudflare Pages

1. Workers & Pages → Create → Connect this Git repo.
2. Build settings:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | `20` or newer |

3. Environment variables (Production + Preview):

- `VITE_SITE_URL` — final `https://…` domain (no trailing slash)
- `VITE_SANITY_PROJECT_ID` — `ve9qsumc`
- `VITE_SANITY_DATASET` — `production`
- `SANITY_API_READ_TOKEN` — only if the dataset is private

4. Confirm Preview: `/ar/`, `/en/`, a blog post, `/sitemap.xml`, `/robots.txt`.
5. Create a **Deploy hook** (Settings → Builds → Deploy hooks). Copy the URL.

Root `/` redirects to `/ar/` via `public/_redirects`.

## 3. Sanity webhook → Cloudflare rebuild

1. Sanity Manage → **API → Webhooks → Create**.
2. URL = Cloudflare Deploy Hook.
3. Trigger: Create / Update / Delete on `post` (or all documents).
4. Dataset: `production`.
5. Publish a small edit; confirm a Pages build starts.

## 4. Domain DNS on Cloudflare

1. Pages → Custom domains → add the client domain.
2. Move DNS to Cloudflare (nameservers or records as instructed).
3. Set `VITE_SITE_URL` to that https origin and **redeploy**.
4. Smoke-test WhatsApp / Open Graph on a post URL.

## 5. Google Search Console

1. Verify the property for the final domain.
2. Submit `https://<domain>/sitemap.xml`.
3. Request indexing for `/ar/` and `/en/` if needed.

## Local commands

```bash
npm run sync:posts   # Sanity → src/generated/posts.json
npm run sitemap      # public/sitemap.xml + robots.txt
npm run dev          # sync + sitemap + SSG dev
npm run build        # sync + sitemap + SSG → dist/
npm run studio       # Sanity Studio
```

Without Sanity credentials, the build keeps the existing generated posts / fallbacks.

## URL map

| Path | Meaning |
| --- | --- |
| `/` | Redirects to `/ar/` |
| `/ar/…` | Arabic, `dir="rtl"` |
| `/en/…` | English, `dir="ltr"` |
| `/ar/blog/<slug>` | Static article HTML |
| `/sitemap.xml` | All locale URLs |
| `/robots.txt` | Points at the sitemap |

## Notes

- Do **not** fetch Sanity from the browser.
- `scripts/sync-posts.mjs` is the only Sanity client during the site build.
- Vercel Hobby is non-commercial — production should stay on Cloudflare Pages.
- Client-facing PDF: `docs/Radar-CMS-Client-Setup.pdf`.
