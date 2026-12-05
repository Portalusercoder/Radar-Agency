/** Public site origin used for canonical URLs, Open Graph, and sitemap. */
export const SITE_URL =
  (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, "") || "https://radaragency.sa";
