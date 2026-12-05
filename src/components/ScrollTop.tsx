import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollToTop } from "../scroll";

export function ScrollTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    scrollToTop();
  }, [pathname, hash]);
  return null;
}
