import { BadgeCheck, Gauge } from "lucide-react";
import { useState } from "react";

import { SegmentedControl } from "@/components/shared/segmented-control";
import { Badge } from "@/components/ui/badge";
import { rankShowrooms, type RankedShowroom } from "@/content";
import { formatRupees } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useExample } from "../../example/example-context";

const distances = [
  { value: "5", label: "5 km" },
  { value: "10", label: "10 km" },
  { value: "15", label: "15 km" },
] as const;

/** Whether going past the nearest showroom pays, in one sentence. */
function advice(list: RankedShowroom[]) {
  const best = list[0];
  const nearest = [...list].sort((left, right) => left.distanceKm - right.distanceKm)[0];
  if (!best || !nearest) return "";
  if (best.id === nearest.id) return `${best.name} is both the nearest and the cheapest here.`;
  const kind = best.confidence === "estimated" ? " That’s an estimate: ask for a proforma." : "";
  return `${best.name} is ${formatRupees(nearest.price - best.price)} cheaper than the nearest one.${kind}`;
}

/** Widen the search and see whether a longer drive pays. */
export function ShowroomsDemo() {
  const { fair } = useExample();
  const [radius, setRadius] = useState<(typeof distances)[number]["value"]>("5");
  const list = rankShowrooms(fair, Number(radius));

  return (
    <div className="space-y-4">
      <SegmentedControl
        label="How far would you go?"
        value={radius}
        options={distances}
        onValueChange={setRadius}
      />
      <ol className="divide-y overflow-hidden rounded-xl border bg-card shadow-sm">
        {list.map((showroom, index) => (
          <li
            key={showroom.id}
            className={cn(
              "flex items-center gap-3 px-4 py-3 duration-300 animate-in fade-in motion-reduce:animate-none",
              index === 0 && "bg-success-soft/60",
            )}
          >
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold">
                {showroom.name}
                {showroom.confidence === "verified" ? (
                  <Badge variant="success">
                    <BadgeCheck aria-hidden />
                    Verified
                  </Badge>
                ) : (
                  <Badge variant="muted">
                    <Gauge aria-hidden />
                    Estimated
                  </Badge>
                )}
              </span>
              <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">
                {showroom.distanceKm} km. {showroom.note}.
              </span>
            </span>
            <span className="shrink-0 text-right font-extrabold tabular-nums">
              {formatRupees(showroom.price)}
            </span>
          </li>
        ))}
      </ol>
      <p role="status" className="text-sm font-medium">
        {advice(list)}
      </p>
      <p className="text-xs text-muted-foreground">
        Example showrooms. The app shows real ones near you as their quotes come in.
      </p>
    </div>
  );
}
