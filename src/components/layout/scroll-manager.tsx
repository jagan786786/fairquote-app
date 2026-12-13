import { useEffect } from "react";
import { useLocation } from "react-router";

import { siteConfig } from "@/config/site";

const titles: Record<string, string> = {
  "/": `${siteConfig.name} — ${siteConfig.tagline}`,
  "/methodology": `How we calculate · ${siteConfig.name}`,
};

/**
 * What a server-rendered site does for free: on a new page, start at the top (or at the
 * #section in the link) and set the tab title.
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = titles[pathname] ?? `Page not found · ${siteConfig.name}`;
  }, [pathname]);

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    // Wait a frame so a lazily loaded page has rendered its sections.
    const frame = requestAnimationFrame(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}
