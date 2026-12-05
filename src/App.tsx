import type { RouteRecord } from "vite-react-ssg";
import { Navigate, useParams } from "react-router-dom";
import { Layout } from "./components/Layout";
import { LocaleShell } from "./components/LocaleShell";
import { getPostSlugs } from "./content/posts";
import { LEGACY_SERVICE_SLUGS, SERVICES, servicePath } from "./data";
import { LOCALES } from "./paths";
import { Blog } from "./pages/Blog";
import { Contract } from "./pages/Contract";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Packages } from "./pages/Packages";
import { Portfolio } from "./pages/Portfolio";
import { Post } from "./pages/Post";
import { Service } from "./pages/Service";
import { Terms } from "./pages/Terms";

function LegacyService() {
  const { slug = "", locale = "ar" } = useParams();
  const next = LEGACY_SERVICE_SLUGS[slug];
  if (next) return <Navigate to={`/${locale}${servicePath(next)}`} replace />;
  if (SERVICES.some((service) => service.slug === slug)) {
    return <Navigate to={`/${locale}${servicePath(slug)}`} replace />;
  }
  return <Navigate to={`/${locale}/#services`} replace />;
}

/** Every locale-prefixed URL the SSG build should emit as static HTML. */
function allStaticPaths() {
  const slugs = getPostSlugs();
  const pages = [
    "",
    "portfolio",
    "packages",
    "blog",
    "terms",
    "contract",
    ...SERVICES.map((service) => service.slug),
    ...slugs.map((slug) => `blog/${slug}`),
  ];
  return LOCALES.flatMap((locale) => pages.map((page) => (page ? `${locale}/${page}` : locale)));
}

const serviceChildren: RouteRecord[] = SERVICES.map((service) => ({
  path: service.slug,
  element: <Service slug={service.slug} />,
}));

export const routes: RouteRecord[] = [
  {
    path: "/",
    element: <Navigate to="/ar/" replace />,
  },
  {
    path: "/:locale",
    element: <LocaleShell />,
    getStaticPaths: allStaticPaths,
    children: [
      {
        element: <Layout />,
        children: [
          { index: true, element: <Home /> },
          ...serviceChildren,
          { path: "services", element: <Navigate to="../#services" replace /> },
          { path: "services/:slug", element: <LegacyService /> },
          { path: "portfolio", element: <Portfolio /> },
          { path: "packages", element: <Packages /> },
          { path: "blog", element: <Blog /> },
          { path: "blog/:slug", element: <Post /> },
          { path: "terms", element: <Terms /> },
          { path: "terms-and-conditions", element: <Navigate to="../terms" replace /> },
          { path: "contract", element: <Contract /> },
          { path: "contracting-policy", element: <Navigate to="../contract" replace /> },
          { path: "*", element: <NotFound /> },
        ],
      },
    ],
  },
];

export default routes;
