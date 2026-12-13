import { Ban, Check, IndianRupee, Scale, ShieldCheck, TriangleAlert } from "lucide-react";

import { PriceSplitBar } from "@/components/shared/price-split-bar";
import { StatTile } from "@/components/shared/stat-tile";
import { overchargeFor } from "@/content";
import { formatLakhRange, formatLakhs, formatRupees } from "@/lib/format";
import { splitFairPrice, splitQuote } from "@/lib/price-split";
import { cn } from "@/lib/utils";
import { quotedLines, sampleFair, sampleQuote, sampleShowrooms, sampleSummary } from "../sample";

/*
 * Small, static pictures of each app screen for the tour, built from the app's components
 * and the sample quote. They're decorative: the tour's text says what each one shows.
 */

export function FairPriceMock() {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <StatTile
          icon={IndianRupee}
          label="Fair on-road from"
          value={formatLakhs(sampleFair.fairLow, 2)}
        />
        <StatTile
          icon={ShieldCheck}
          tone="success"
          label="Must pay"
          value={formatRupees(sampleFair.fixedTotal)}
        />
        <StatTile
          icon={Scale}
          tone="warning"
          label="Insurance from"
          value={formatRupees(sampleFair.insuranceLow)}
        />
        <StatTile icon={Ban} tone="danger" label="Dealer add-ons" value="₹0" />
      </div>
      <div className="rounded-xl border bg-card p-4 shadow-sm">
        <p className="text-xs font-semibold text-muted-foreground">Where your money goes</p>
        <PriceSplitBar parts={splitFairPrice(sampleFair)} compact className="mt-3" />
      </div>
    </div>
  );
}

export function QuoteAuditMock() {
  return (
    <div className="grid gap-3 sm:grid-cols-[1fr_11rem]">
      <ul className="divide-y rounded-xl border bg-card px-4 shadow-sm">
        {quotedLines.slice(0, 6).map((line) => {
          const above = overchargeFor(line);
          return (
            <li key={line.id} className="flex items-center justify-between gap-3 py-2.5">
              <span className="min-w-0">
                <span className="block truncate text-xs font-medium">{line.label}</span>
                <span
                  className={cn(
                    "block text-[11px]",
                    above > 0 ? "font-semibold text-danger" : "text-muted-foreground",
                  )}
                >
                  {above > 0 ? `${formatRupees(above)} above fair` : "Fair"}
                </span>
              </span>
              <span
                className={cn(
                  "shrink-0 rounded-md border px-2 py-1 text-xs tabular-nums",
                  above > 0 && "border-danger/40 bg-danger-soft/50",
                )}
              >
                {formatRupees(line.dealerAmount)}
              </span>
            </li>
          );
        })}
      </ul>
      <div className="rounded-xl border bg-card p-4 shadow-sm">
        <p className="text-xs font-semibold text-muted-foreground">Live check</p>
        <p className="mt-2 text-[11px] text-muted-foreground">Total on quote</p>
        <p className="font-extrabold tabular-nums">{formatRupees(sampleSummary.dealerTotal)}</p>
        <div className="mt-3 rounded-lg bg-danger-soft px-2.5 py-2 text-danger">
          <p className="flex items-center gap-1 text-[11px] font-semibold">
            <TriangleAlert className="size-3" aria-hidden />
            Above fair
          </p>
          <p className="text-lg font-extrabold tabular-nums">
            {formatRupees(sampleSummary.overcharge)}
          </p>
        </div>
        <PriceSplitBar
          parts={splitQuote(sampleQuote.lines)}
          compact
          className="mt-3 hidden sm:block"
        />
      </div>
    </div>
  );
}

export function ShowroomsMock() {
  const list = sampleShowrooms.slice(0, 4);
  const best = list[0]?.effectivePrice ?? 0;
  const worst = list.at(-1)?.effectivePrice ?? best;
  return (
    <ol className="divide-y rounded-xl border bg-card shadow-sm">
      {list.map((showroom, index) => {
        const gap = showroom.effectivePrice - best;
        const width = worst > best ? 12 + (gap / (worst - best)) * 88 : 12;
        return (
          <li
            key={showroom.id}
            className={cn("flex items-center gap-3 px-4 py-3", index === 0 && "bg-success-soft/40")}
          >
            <span
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold",
                index === 0
                  ? "bg-success text-success-foreground"
                  : "bg-muted text-muted-foreground",
              )}
            >
              {index + 1}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold">{showroom.name}</span>
              <span className="block text-[11px] text-muted-foreground">
                {showroom.area} · {showroom.distanceKm} km ·{" "}
                {showroom.confidence === "verified" ? "Verified quote" : "Estimate"}
              </span>
            </span>
            <span className="w-24 shrink-0 text-right">
              <span className="block text-sm font-extrabold tabular-nums">
                {formatLakhs(showroom.effectivePrice)}
              </span>
              <span className="mt-1 block h-1 overflow-hidden rounded-full bg-muted">
                <span
                  className={cn(
                    "block h-full rounded-full",
                    index === 0 ? "bg-success" : "bg-warning",
                  )}
                  style={{ width: `${String(width)}%` }}
                />
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function PackMock() {
  const flagged = sampleSummary.flaggedLines.slice(0, 3);
  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm">
      <p className="text-[11px] text-muted-foreground">FairQuote negotiation notes</p>
      <p className="font-extrabold">{sampleFair.variant.name}</p>
      <div className="mt-3 grid grid-cols-2 gap-3 border-y py-3">
        <div>
          <p className="text-[11px] text-muted-foreground">Your target</p>
          <p className="font-extrabold tabular-nums">
            {formatLakhRange(sampleFair.fairLow, sampleFair.fairHigh)}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-muted-foreground">You could save</p>
          <p className="font-extrabold tabular-nums text-success">
            {formatRupees(sampleSummary.overcharge)}
          </p>
        </div>
      </div>
      <ul className="mt-3 space-y-2">
        {flagged.map((line) => (
          <li key={line.id} className="flex gap-2 text-xs leading-5">
            <Check className="mt-0.5 size-3.5 shrink-0 text-success" aria-hidden />
            <span>
              <span className="font-semibold">{line.label}: </span>
              <span className="text-muted-foreground">
                {line.whatToSay ?? "Please remove this; it isn’t a statutory charge."}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
