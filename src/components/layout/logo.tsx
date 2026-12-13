import { Link } from "react-router";

import { routes, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** The same mark as the app's sidebar: an "FQ" tile and the wordmark. */
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link
      to={routes.home}
      aria-label={`${siteConfig.name} home`}
      className="flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-black tracking-tight text-primary-foreground shadow-[inset_0_-2px_0_rgb(0_0_0/0.2)]">
        FQ
      </span>
      <span
        className={cn(
          "font-display text-[15px] uppercase tracking-[0.08em]",
          tone === "light" ? "text-white" : "text-ink",
        )}
      >
        {siteConfig.name}
      </span>
    </Link>
  );
}
