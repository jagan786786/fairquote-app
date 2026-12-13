import { IndianRupee, ShieldCheck, Store, TriangleAlert } from "lucide-react";

import { AppWindow } from "@/components/shared/app-window";
import { PriceSplitBar } from "@/components/shared/price-split-bar";
import { StatTile } from "@/components/shared/stat-tile";
import { formatLakhs, formatRupees } from "@/lib/format";
import { splitQuote } from "@/lib/price-split";
import { sampleFair, sampleQuote, sampleShowrooms, sampleSummary } from "../sample";

/** The app's dashboard for the sample quote, drawn with the app's own components. */
export function AppPreview() {
  const best = sampleShowrooms[0];
  return (
    <AppWindow title="FairQuote · Your quote, audited" className="text-foreground">
      <div aria-hidden className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <StatTile
            icon={IndianRupee}
            label="Fair on-road from"
            value={formatRupees(sampleFair.fairLow)}
            hint={sampleFair.variant.name}
          />
          <StatTile
            icon={TriangleAlert}
            tone="danger"
            label="Above fair"
            value={formatRupees(sampleSummary.overcharge)}
            hint={`${String(sampleSummary.flaggedLines.length)} lines to question`}
          />
          <StatTile
            icon={ShieldCheck}
            tone="success"
            label="Must pay"
            value={formatRupees(sampleFair.fixedTotal)}
            hint="Same everywhere"
          />
          <StatTile
            icon={Store}
            tone="neutral"
            label="Best nearby"
            value={best ? formatLakhs(best.effectivePrice) : "—"}
            hint={best?.name}
          />
        </div>
        <div className="rounded-xl border bg-card p-4 shadow-sm">
          <p className="text-xs font-semibold text-muted-foreground">
            What the dealer’s total is made of
          </p>
          <PriceSplitBar parts={splitQuote(sampleQuote.lines)} compact className="mt-3" />
        </div>
      </div>
    </AppWindow>
  );
}
