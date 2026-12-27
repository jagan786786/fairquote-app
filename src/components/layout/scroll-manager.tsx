import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router";

import { siteConfig } from "@/config/site";
import { prefersReducedMotion } from "@/lib/motion";

const titles: Record<string, string> = {
  "/": `${siteConfig.name} — ${siteConfig.tagline}`,
  "/methodology": `How we calculate · ${siteConfig.name}`,
};

/**
 * What a server-rendered site does for free: on a new page, start at the top (or at the
 * #section in the link), move the keyboard there, and set the tab title. Back and forward are
 * left to the browser, which returns to where the visitor was.
 */
export function ScrollManager() {
  // `key` changes on every click, so a link to the section you came from works again.
  const { pathname, hash, key } = useLocation();
  const navigation = useNavigationType();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    document.title = titles[pathname] ?? `Page not found · ${siteConfig.name}`;
  }, [pathname]);

  useEffect(() => {
    const cameFrom = previousPath.current;
    previousPath.current = pathname;
    const samePage = cameFrom === pathname;
    // Going back, or a reload without a #section: the browser restores the position.
    if (navigation === "POP" && (cameFrom !== null || !hash)) return;

    if (cameFrom !== null && !samePage) {
      document.getElementById("main")?.focus({ preventScroll: true });
    }
    const behavior = samePage && !prefersReducedMotion() ? "smooth" : "instant";
    if (!hash) {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    // Wait a frame so the page has rendered its sections.
    const frame = requestAnimationFrame(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key, navigation]);

  return null;
}
