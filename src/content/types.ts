import type { PortableTextBlock } from "@portabletext/types";
import type { Text } from "../i18n";

export type PostCategory = "journal" | "cases";

export type BlogPost = {
  slug: string;
  category: PostCategory;
  title: Text;
  /** Display date already localized for ar / en. */
  date: Text;
  excerpt: Text;
  /** Cover image URL, or a local fallback path. */
  coverImage: string;
  coverAlt: Text;
  /** Plain paragraphs (fallback content) or Portable Text per locale. */
  body: Text[] | { ar: PortableTextBlock[]; en: PortableTextBlock[] };
  bodyFormat: "paragraphs" | "portable";
  seoTitle: Text;
  seoDescription: Text;
  publishedAt: string;
};
