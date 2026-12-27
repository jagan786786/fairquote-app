import { useState } from "react";

import { RangeSlider } from "@/components/shared/range-slider";
import { Rupees } from "@/components/shared/rupees";
import { overchargeFor, summarizeQuote, type PriceLine } from "@/content";
import { formatRupees } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useExample } from "../../example/example-context";

/** How far each slider goes, for charges that differ between dealers. */
const SLIDER_MAX: Record<string, number> = { accessories: 40_000, handling: 20_000 };

function verdict(line: PriceLine) {
  const above = overchargeFor(line);
  if (above > 0) {
    return <span className="font-semibold text-danger">{formatRupees(above)} above fair</span>;
  }
  if (line.fairHigh !== undefined && line.dealerAmount < line.fairAmount) {
    return "Below the usual range: check that the cover is the same";
  }
  return <span className="font-semibold text-success">Fair</span>;
}

/** Change what the dealer charges and watch the audit follow. */
export function QuoteAuditDemo() {
  const { fair } = useExample();
  // What the visitor changed; every other amount is the example dealer's.
  const [amounts, setAmounts] = useState<Record<string, number>>({});

  // Insurance goes to 10% of the car's price: well past both ends of the fair range.
  const maxOf = (id: string) =>
    SLIDER_MAX[id] ?? Math.ceil((fair.variant.exShowroom * 0.1) / 1000) * 1000;
  const lines = fair.lines.map((line) => {
    const amount = amounts[line.id];
    // An amount set for a dearer car may be past this car's slider.
    return amount === undefined
      ? line
      : { ...line, dealerAmount: Math.min(amount, maxOf(line.id)) };
  });
  const { dealerTotal, overcharge } = summarizeQuote(lines);

  return (
    <div className="space-y-4">
      <div className="space-y-4 rounded-xl border bg-card p-4 shadow-sm">
        <p className="text-sm text-muted-foreground">
          Drag what the dealer charges for a {fair.variant.name}:
        </p>
        {lines
          .filter((line) => line.bucket !== "fixed")
          .map((line) => (
            <RangeSlider
              key={line.id}
              label={line.label}
              value={line.dealerAmount}
              min={0}
              max={maxOf(line.id)}
              step={100}
              tone={overchargeFor(line) > 0 ? "danger" : "primary"}
              onValueChange={(amount) => setAmounts((before) => ({ ...before, [line.id]: amount }))}
              hint={verdict(line)}
            />
          ))}
      </div>
      <dl className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border bg-card p-4 shadow-sm">
          <dt className="text-xs text-muted-foreground">Total on quote</dt>
          <dd className="text-lg font-extrabold">
            <Rupees value={dealerTotal} />
          </dd>
        </div>
        <div
          className={cn(
            "rounded-xl p-4 transition-colors duration-300",
            overcharge > 0 ? "bg-danger-soft text-danger" : "bg-success-soft text-success",
          )}
        >
          <dt className="text-xs">Above fair</dt>
          <dd className="text-lg font-extrabold">
            <Rupees value={overcharge} />
          </dd>
        </div>
      </dl>
    </div>
  );
}
