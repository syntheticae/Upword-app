import { useLayoutEffect, type DependencyList } from "react";

export function scrollToTop(container?: HTMLElement | null): void {
  if (container) {
    container.scrollTop = 0;
    return;
  }
  if (typeof window === "undefined") return;
  if (typeof window.scrollTo === "function") {
    window.scrollTo(0, 0);
  }
  if (typeof document !== "undefined") {
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
  }
}

export function useScrollToTop(deps: DependencyList): void {
  useLayoutEffect(() => {
    scrollToTop();
    if (typeof window === "undefined" || typeof window.requestAnimationFrame !== "function") {
      return;
    }
    // Re-assert on next frame so iOS WKWebView momentum or lazy layout settles at top.
    const rafId = window.requestAnimationFrame(() => scrollToTop());
    return () => window.cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
