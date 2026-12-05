import { Head } from "vite-react-ssg";
import type { Locale, Text } from "../i18n";
import { withLocale } from "../paths";
import { SITE_URL } from "../site";

type SeoProps = {
  locale: Locale;
  /** Path without locale prefix, e.g. `/blog/slug` or `/`. */
  path: string;
  title: string | Text;
  description: string | Text;
  image?: string;
  type?: "website" | "article";
};

function pick(value: string | Text, locale: Locale) {
  return typeof value === "string" ? value : value[locale];
}

function absoluteUrl(path: string) {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Meta, Open Graph, Twitter, canonical and hreflang for statically rendered pages. */
export function Seo({ locale, path, title, description, image, type = "website" }: SeoProps) {
  const pageTitle = pick(title, locale);
  const pageDescription = pick(description, locale);
  const canonical = absoluteUrl(withLocale(locale, path));
  const arUrl = absoluteUrl(withLocale("ar", path));
  const enUrl = absoluteUrl(withLocale("en", path));
  const ogImage = absoluteUrl(image || "/media/poster.jpg");
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <Head>
      <html lang={locale} dir={dir} />
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <link rel="canonical" href={canonical} />
      <link rel="alternate" hrefLang="ar" href={arUrl} />
      <link rel="alternate" hrefLang="en" href={enUrl} />
      <link rel="alternate" hrefLang="x-default" href={arUrl} />

      <meta property="og:site_name" content={locale === "ar" ? "رادار" : "Radar"} />
      <meta property="og:locale" content={locale === "ar" ? "ar_SA" : "en_US"} />
      <meta property="og:locale:alternate" content={locale === "ar" ? "en_US" : "ar_SA"} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={ogImage} />
    </Head>
  );
}
