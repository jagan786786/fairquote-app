import type { ReactNode } from "react";

/** An amount crossed out in red pen: a charge the buyer can refuse. */
export function Struck({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block text-muted-foreground">
      {children}
      <span
        aria-hidden
        className="absolute -inset-x-1.5 top-[52%] h-[2px] origin-left -rotate-[5deg] rounded-full bg-danger motion-safe:animate-pen-strike"
      />
    </span>
  );
}

/** An amount circled in red pen: a market price that is too high. */
export function Circled({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        aria-hidden
        viewBox="0 0 100 40"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-2 -inset-y-1 h-[calc(100%+0.5rem)] w-[calc(100%+1rem)] -rotate-3 overflow-visible"
      >
        <path
          d="M8 22 C 6 6, 90 2, 95 18 C 99 33, 30 40, 10 30 C 2 26, 4 16, 16 10"
          pathLength={1}
          fill="none"
          stroke="var(--color-danger)"
          strokeWidth={2.2}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          strokeDasharray="1"
          className="motion-safe:animate-pen-circle"
        />
      </svg>
    </span>
  );
}
