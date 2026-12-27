import { useState } from "react";

import { RangeSlider } from "@/components/shared/range-slider";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { budgetFit, calculateFairPrice, cars, type BudgetFit } from "@/content";
import { formatLakhRange } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useExample } from "../../example/example-context";

const fits: Record<BudgetFit, { label: string; variant: BadgeProps["variant"] }> = {
  fits: { label: "Fits", variant: "success" },
  tight: { label: "Only with cheaper insurance", variant: "warning" },
  over: { label: "Over budget", variant: "muted" },
};

/** Set a budget for the whole price, tax and insurance included. */
export function BudgetDemo() {
  const { input } = useExample();
  const [budget, setBudget] = useState(13_00_000);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border bg-card p-4 shadow-sm">
        <RangeSlider
          label="The most you want to pay, on the road"
          value={budget}
          min={8_00_000}
          max={26_00_000}
          step={10_000}
          onValueChange={setBudget}
        />
      </div>
      <ul className="divide-y rounded-xl border bg-card shadow-sm">
        {cars.map((car) => {
          const fair = calculateFairPrice({ ...input, variantId: car.id });
          const fit = budgetFit(fair, budget);
          return (
            <li
              key={car.id}
              className="flex items-center justify-between gap-3 px-4 py-3 transition-colors"
            >
              <span className={cn("min-w-0", fit === "over" && "text-muted-foreground")}>
                <span className="block text-sm font-semibold">{car.name}</span>
                <span className="block text-xs tabular-nums text-muted-foreground">
                  {formatLakhRange(fair.fairLow, fair.fairHigh)}
                </span>
              </span>
              <Badge
                variant={fits[fit].variant}
                className="shrink whitespace-normal text-center leading-4"
              >
                {fits[fit].label}
              </Badge>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
