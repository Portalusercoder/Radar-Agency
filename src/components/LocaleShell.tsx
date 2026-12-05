import { Navigate, Outlet, useParams } from "react-router-dom";
import { I18nProvider, resolveLocaleParam } from "../i18n";
import { isLocale } from "../paths";
import { LeadProvider } from "../lead";
import { SiteLoader } from "./SiteLoader";
import { ScrollTop } from "./ScrollTop";

export function LocaleShell() {
  const { locale: raw } = useParams();
  if (!isLocale(raw)) {
    return <Navigate to="/ar/" replace />;
  }
  const locale = resolveLocaleParam(raw);

  return (
    <I18nProvider locale={locale}>
      <LeadProvider>
        <SiteLoader />
        <ScrollTop />
        <Outlet />
      </LeadProvider>
    </I18nProvider>
  );
}
