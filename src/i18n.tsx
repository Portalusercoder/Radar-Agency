import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { DEFAULT_LOCALE, isLocale, stripLocale, withLocale, type Locale } from "./paths";

export type { Locale };
export type Text = { ar: string; en: string };

type I18nContextValue = {
  locale: Locale;
  dir: "rtl" | "ltr";
  isAr: boolean;
  t: (text: Text) => string;
  /** Switch language by navigating to the same path under the other locale. */
  toggleLocale: () => void;
  setLocale: (locale: Locale) => void;
};

const I18nContext = createContext<I18nContextValue | null>(null);

const TITLES: Text = {
  ar: "رادار | وكالة تسويق رقمية للسوق السعودي",
  en: "Radar | Digital marketing for the Saudi market",
};

const DESCRIPTIONS: Text = {
  ar: "وكالة رادار تدير حملاتك على سناب شات وتيك توك وقوقل، وتربطها بمتجرك على سلة أو زد. تقارير شهرية بالريال السعودي.",
  en: "Radar runs Snapchat, TikTok, and Google campaigns tied to your Salla or Zid store. Monthly reports in Saudi riyals.",
};

export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      const bare = stripLocale(location.pathname);
      navigate(`${withLocale(next, bare)}${location.search}${location.hash}`);
    },
    [locale, location.hash, location.pathname, location.search, navigate],
  );

  const toggleLocale = useCallback(() => {
    setLocale(locale === "ar" ? "en" : "ar");
  }, [locale, setLocale]);

  const t = useCallback((text: Text) => text[locale], [locale]);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      dir: locale === "ar" ? "rtl" : "ltr",
      isAr: locale === "ar",
      t,
      setLocale,
      toggleLocale,
    }),
    [locale, t, setLocale, toggleLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}

export function resolveLocaleParam(value: string | undefined): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export { TITLES, DESCRIPTIONS };
