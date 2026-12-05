import { useCallback } from "react";
import { useI18n } from "../i18n";
import { withLocale } from "../paths";

/** Prefix internal links with the active locale (`/ar/...` or `/en/...`). */
export function useAppPath() {
  const { locale } = useI18n();
  return useCallback((to: string) => withLocale(locale, to), [locale]);
}
