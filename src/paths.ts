export const LOCALES = ["ar", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "ar";

export function isLocale(value: string | undefined): value is Locale {
  return value === "ar" || value === "en";
}

/**
 * Prefix a site path with the active locale.
 * Accepts "/", "/blog", "/media-buying", "/#services".
 */
export function withLocale(locale: Locale, to: string): string {
  if (!to || to.startsWith("http") || to.startsWith("mailto") || to.startsWith("tel")) return to;

  const hashIndex = to.indexOf("#");
  const pathPart = hashIndex >= 0 ? to.slice(0, hashIndex) : to;
  const hash = hashIndex >= 0 ? to.slice(hashIndex) : "";
  const clean = pathPart === "" || pathPart === "/" ? "" : pathPart.startsWith("/") ? pathPart : `/${pathPart}`;

  return `/${locale}${clean}${hash}` || `/${locale}/`;
}

/** Strip `/ar` or `/en` from the start of a pathname. */
export function stripLocale(pathname: string): string {
  const match = pathname.match(/^\/(ar|en)(?=\/|$)/);
  if (!match) return pathname || "/";
  const rest = pathname.slice(match[0].length);
  return rest || "/";
}

export function localeFromPathname(pathname: string): Locale {
  const segment = pathname.split("/").filter(Boolean)[0];
  return isLocale(segment) ? segment : DEFAULT_LOCALE;
}
