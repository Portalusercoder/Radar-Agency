import generated from "../generated/posts.json" with { type: "json" };
import { FALLBACK_POSTS } from "./fallbackPosts";
import type { BlogPost } from "./types";

const fromFile = (generated as { posts?: BlogPost[] }).posts;

/** All posts embedded at build time. Never fetched in the browser. */
export const POSTS: BlogPost[] = fromFile && fromFile.length > 0 ? fromFile : FALLBACK_POSTS;

export function getPost(slug: string): BlogPost | undefined {
  return POSTS.find((post) => post.slug === slug);
}

export function getPostSlugs(): string[] {
  return POSTS.map((post) => post.slug);
}
