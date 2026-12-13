import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * A picture of the app, drawn with the app's own components and sample data, inside a
 * browser frame. It's an illustration: marked `aria-hidden` where the surrounding text
 * already says what it shows, and never interactive.
 */
export function AppWindow({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border bg-background shadow-[0_24px_60px_-20px_rgb(16_34_61/0.45)]",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b bg-card px-4 py-2.5">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[oklch(0.7_0.17_25)]" />
          <span className="size-2.5 rounded-full bg-[oklch(0.82_0.15_85)]" />
          <span className="size-2.5 rounded-full bg-[oklch(0.72_0.15_150)]" />
        </span>
        <span className="flex-1 truncate rounded-md bg-muted px-3 py-1 text-center text-[11px] text-muted-foreground">
          {title}
        </span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}
