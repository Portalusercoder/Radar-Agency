import type Lenis from "lenis";

/**
 * Lenis keeps its own scroll position, so a plain window.scrollTo can be
 * overridden on the next frame. SmoothScroll registers its instance here so
 * route changes can reset both.
 */
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function scrollToTop() {
  if (lenis) {
    lenis.scrollTo(0, { immediate: true, force: true });
    return;
  }
  window.scrollTo(0, 0);
}
