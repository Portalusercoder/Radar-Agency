/**
 * Writes public/sitemap.xml and public/robots.txt from the SSG route map + posts.
 * Uses VITE_SITE_URL (no trailing slash). Defaults to https://radaragency.sa.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function loadDotEnv() {
  const envPath = join(root, ".env");
  if (!existsSync(envPath)) return;
  for (const line of readFileSync(envPath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = value;
  }
}

loadDotEnv();

const siteUrl = (process.env.VITE_SITE_URL || "https://radaragency.sa").replace(/\/$/, "");
const postsFile = join(root, "src/generated/posts.json");

const SERVICE_SLUGS = ["media-buying", "store-design", "branding", "content-creation"];

const STATIC_PAGES = ["", "portfolio", "packages", "blog", "terms", "contract", ...SERVICE_SLUGS];

function postSlugs() {
  if (!existsSync(postsFile)) return [];
  try {
    const data = JSON.parse(readFileSync(postsFile, "utf8"));
    return (data.posts || []).map((post) => post.slug).filter(Boolean);
  } catch {
    return [];
  }
}

function loc(path) {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

function entry(path, { lastmod, changefreq = "weekly", priority = "0.7" } = {}) {
  const lines = [`  <url>`, `    <loc>${loc(path)}</loc>`];
  if (lastmod) lines.push(`    <lastmod>${lastmod}</lastmod>`);
  lines.push(`    <changefreq>${changefreq}</changefreq>`);
  lines.push(`    <priority>${priority}</priority>`);
  lines.push(`  </url>`);
  return lines.join("\n");
}

const slugs = postSlugs();
const urls = [];

for (const locale of ["ar", "en"]) {
  for (const page of STATIC_PAGES) {
    const path = page ? `/${locale}/${page}` : `/${locale}/`;
    const isHome = !page;
    urls.push(
      entry(path, {
        changefreq: isHome ? "weekly" : "monthly",
        priority: isHome ? "1.0" : page === "blog" ? "0.8" : "0.7",
      }),
    );
  }
  for (const slug of slugs) {
    urls.push(
      entry(`/${locale}/blog/${slug}`, {
        changefreq: "monthly",
        priority: "0.6",
      }),
    );
  }
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

writeFileSync(join(root, "public/sitemap.xml"), sitemap, "utf8");
writeFileSync(join(root, "public/robots.txt"), robots, "utf8");
console.log(`[sitemap] Wrote ${urls.length} URLs → public/sitemap.xml (${siteUrl})`);
