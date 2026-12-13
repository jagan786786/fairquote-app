import { Ban, Scale, ShieldCheck, type LucideIcon } from "lucide-react";
import { Link } from "react-router";

import { PriceSplitBar } from "@/components/shared/price-split-bar";
import { SectionCard } from "@/components/shared/section-card";
import { SectionHeading } from "@/components/shared/section-heading";
import type { Tone } from "@/components/shared/stat-tile";
import { routes } from "@/config/site";
import { chargeBuckets, groupByBucket, type ChargeBucket } from "@/content";
import { formatLakhRange, formatRupees } from "@/lib/format";
import { splitFairPrice } from "@/lib/price-split";
import { cn } from "@/lib/utils";
import { sampleArea, sampleFair, sampleQuote } from "../sample";

const meta: Record<ChargeBucket, { icon: LucideIcon; tone: Tone; what: string; youDo: string }> = {
  fixed: {
    icon: ShieldCheck,
    tone: "success",
    what: "Set by law or the manufacturer. Every showroom must charge the same.",
    youDo: "Check them, don’t negotiate them.",
  },
  range: {
    icon: Scale,
    tone: "warning",
    what: "A market price. Insurers charge different amounts for the same cover.",
    youDo: "Get a second quote for the same cover.",
  },
  optional: {
    icon: Ban,
    tone: "danger",
    what: "Dealer extras. None of them are needed to register the car.",
    youDo: "Keep only what you chose. Ask to remove the rest.",
  },
};

export function PriceAnatomy() {
  const groups = groupByBucket(sampleQuote.lines.filter((line) => line.dealerAmount > 0));

  return (
    <section
      id="fair-price"
      aria-labelledby="anatomy-title"
      className="scroll-mt-16 py-20 sm:py-24"
    >
      <div className="container-page">
        <SectionHeading
          id="anatomy-title"
          eyebrow="Fair price explained"
          title="Every on-road price is three kinds of charge"
          description={
            <>
              Once you can see them separately, you know what to check, what to compare and what to
              refuse. Here’s a real-format example: a {sampleFair.variant.name} bought on a loan in{" "}
              {sampleArea}.
            </>
          }
        />

        <div className="mt-10 rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Fair on-road price</p>
              <p className="mt-1 text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl">
                {formatLakhRange(sampleFair.fairLow, sampleFair.fairHigh)}
              </p>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">
              A range, not one number, because insurance is a market price. The rest is fixed.
            </p>
          </div>
          <PriceSplitBar parts={splitFairPrice(sampleFair)} className="mt-6" />
        </div>

        <div className="mt-6 grid gap-4 lg:grid-flow-col lg:grid-cols-[1.15fr_1fr] lg:grid-rows-[auto_1fr] [&>*]:min-w-0">
          {groups.map(({ bucket, lines }) => {
            const { icon, tone, what, youDo } = meta[bucket];
            const info = chargeBuckets.find((item) => item.id === bucket);
            const fairTotal =
              bucket === "range"
                ? `${formatRupees(sampleFair.insuranceLow)}+`
                : formatRupees(lines.reduce((sum, line) => sum + line.fairAmount, 0));
            return (
              <SectionCard
                key={bucket}
                id={`anatomy-${bucket}`}
                icon={icon}
                tone={tone}
                title={info?.title ?? bucket}
                description={what}
                aside={
                  <div className="text-right">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                      Fair
                    </p>
                    <p className="whitespace-nowrap font-extrabold tabular-nums">{fairTotal}</p>
                  </div>
                }
                className={cn("flex flex-col", bucket === "fixed" && "lg:row-span-2")}
                bodyClassName="flex flex-1 flex-col"
              >
                <ul className="flex-1 divide-y">
                  {lines.map((line) => (
                    <li key={line.id} className="flex items-start justify-between gap-3 py-2.5">
                      <span className="min-w-0">
                        <span className="block text-sm font-medium">{line.label}</span>
                        <span className="mt-0.5 block text-[11px] leading-4 text-muted-foreground">
                          {line.source}
                        </span>
                      </span>
                      {bucket === "optional" ? (
                        <span className="shrink-0 text-right text-sm tabular-nums">
                          <span className="block text-danger line-through decoration-danger/60">
                            {formatRupees(line.dealerAmount)}
                          </span>
                          <span className="block font-semibold">₹0</span>
                        </span>
                      ) : (
                        <span className="shrink-0 text-sm font-semibold tabular-nums">
                          {formatRupees(
                            bucket === "range" ? sampleFair.insuranceLow : line.fairAmount,
                          )}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 rounded-lg bg-muted/60 px-3 py-2 text-sm font-medium">
                  <span className="text-muted-foreground">What you do: </span>
                  {youDo}
                </p>
              </SectionCard>
            );
          })}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Rates, thresholds and sources for every line are on the{" "}
          <Link to={routes.methodology} className="font-semibold text-primary hover:underline">
            methodology page
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
