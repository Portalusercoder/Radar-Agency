/**
 * Build-time only: pull published posts from Sanity into src/generated/posts.json.
 * The React app imports that file — visitors never hit the Sanity API.
 *
 * Env:
 *   VITE_SANITY_PROJECT_ID  (required to fetch)
 *   VITE_SANITY_DATASET      (default: production)
 *   SANITY_API_READ_TOKEN   (optional; needed for private datasets)
 */
import { createClient } from "@sanity/client";
import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outFile = join(root, "src/generated/posts.json");

/** Load KEY=VALUE pairs from .env into process.env (does not override existing). */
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

const BODY_PROJECTION = `{
  ...,
  _type == "image" => {
    ...,
    "url": asset->url,
    alt
  },
  _type == "youtubeEmbed" => {
    _type,
    _key,
    url,
    title
  },
  _type == "table" => {
    _type,
    _key,
    rows[] {
      _key,
      _type,
      cells
    }
  }
}`;

const QUERY = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
  "slug": slug.current,
  category,
  publishedAt,
  title,
  excerpt,
  coverImage{
    alt,
    "url": asset->url
  },
  body{
    ar[] ${BODY_PROJECTION},
    en[] ${BODY_PROJECTION}
  },
  seoTitle,
  seoDescription
}`;

function asText(value, fallbackAr = "", fallbackEn = "") {
  return {
    ar: value?.ar?.trim() || fallbackAr,
    en: value?.en?.trim() || fallbackEn,
  };
}

function formatDate(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return { ar: iso, en: iso };
  return {
    ar: new Intl.DateTimeFormat("ar-SA", { month: "long", year: "numeric", day: "numeric" }).format(date),
    en: new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", day: "numeric" }).format(date),
  };
}

function mapPost(doc) {
  if (!doc?.slug || !doc.title?.ar || !doc.title?.en) return null;
  const title = asText(doc.title);
  const excerpt = asText(doc.excerpt);
  return {
    slug: doc.slug,
    category: doc.category === "cases" ? "cases" : "journal",
    title,
    date: formatDate(doc.publishedAt),
    excerpt,
    coverImage: doc.coverImage?.url || "/media/snap.jpg",
    coverAlt: asText(doc.coverImage?.alt),
    bodyFormat: "portable",
    body: {
      ar: doc.body?.ar || [],
      en: doc.body?.en || [],
    },
    seoTitle: asText(doc.seoTitle, title.ar, title.en),
    seoDescription: asText(doc.seoDescription, excerpt.ar, excerpt.en),
    publishedAt: doc.publishedAt,
  };
}

function writePosts(posts, source) {
  mkdirSync(dirname(outFile), { recursive: true });
  const payload = {
    generatedAt: new Date().toISOString(),
    source,
    posts,
  };
  writeFileSync(outFile, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(`[sync-posts] Wrote ${posts.length} posts from ${source} → src/generated/posts.json`);
}

function readFallback() {
  if (existsSync(outFile)) {
    try {
      const current = JSON.parse(readFileSync(outFile, "utf8"));
      if (Array.isArray(current.posts) && current.posts.length) return current.posts;
    } catch {
      /* ignore */
    }
  }
  return [];
}

async function main() {
  const projectId = process.env.VITE_SANITY_PROJECT_ID;
  const dataset = process.env.VITE_SANITY_DATASET || "production";
  const token = process.env.SANITY_API_READ_TOKEN;

  if (!projectId || projectId === "your-project-id") {
    const existing = readFallback();
    if (existing.length) {
      writePosts(existing, existing[0]?.bodyFormat === "portable" ? "cache" : "fallback-cache");
      console.log("[sync-posts] No VITE_SANITY_PROJECT_ID — kept existing generated posts.");
      return;
    }
    console.warn("[sync-posts] No Sanity project id and no generated posts. Seed fallback via the app defaults.");
    writePosts([], "empty");
    return;
  }

  const client = createClient({
    projectId,
    dataset,
    apiVersion: "2025-01-01",
    useCdn: true,
    token: token || undefined,
    perspective: "published",
  });

  try {
    const docs = await client.fetch(QUERY);
    const posts = docs.map(mapPost).filter(Boolean);
    if (!posts.length) {
      console.warn("[sync-posts] Sanity returned 0 posts — keeping previous file if any.");
      const existing = readFallback();
      writePosts(existing, existing.length ? "cache" : "empty");
      return;
    }
    writePosts(posts, "sanity");
  } catch (error) {
    console.warn("[sync-posts] Fetch failed:", error.message || error);
    const existing = readFallback();
    writePosts(existing, existing.length ? "cache" : "empty");
    process.exitCode = 0;
  }
}

main();
