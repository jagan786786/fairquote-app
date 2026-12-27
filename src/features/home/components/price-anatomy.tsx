import { ArrowRight, Ban, ChevronDown, Scale, ShieldCheck, type LucideIcon } from "lucide-react";
import { Link } from "react-router";

import { PriceSplitBar } from "@/components/shared/price-split-bar";
import { LakhRange, Rupees } from "@/components/shared/rupees";
import { SectionCard } from "@/components/shared/section-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { SegmentedControl } from "@/components/shared/segmented-control";
import type { Tone } from "@/lib/tone";
import { Button } from "@/components/ui/button";
import { appLinks, routes } from "@/config/site";
import {
  cars,
  chargeBuckets,
  groupByBucket,
  priceDate,
  type ChargeBucket,
  type OwnerType,
  type PaymentMode,
  type PriceLine,
} from "@/content";
import { formatRupees } from "@/lib/format";
import { splitFairPrice } from "@/lib/price-split";
import { cn } from "@/lib/utils";
import { useExample } from "../example/example-context";

const look: Record<ChargeBucket, { icon: LucideIcon; tone: Tone }> = {
  fixed: { icon: ShieldCheck, tone: "success" },
  range: { icon: Scale, tone: "warning" },
  optional: { icon: Ban, tone: "danger" },
};

const owners: { value: OwnerType; label: string }[] = [
  { value: "individual", label: "First car" },
  { value: "individual_additional", label: "Second car" },
  { value: "company", label: "Company" },
];

const payments: { value: PaymentMode; label: string }[] = [
  { value: "loan", label: "Loan" },
  { value: "cash", label: "Cash" },
];

function changeText(change: number | null) {
  if (change === null) return "Change anything above: the rest of the page follows.";
  if (change === 0) return "That change makes no difference to the price.";
  return `That change ${change > 0 ? "adds" : "takes off"} ${formatRupees(Math.abs(change))}.`;
}

/** Car, buyer and payment for the example that the whole page uses. */
function ExampleControls() {
  const { input, update } = useExample();
  return (
    <div className="grid gap-5 border-b pb-6 lg:grid-cols-[1.2fr_1.3fr_0.8fr]">
      <div>
        <label htmlFor="example-car" className="mb-2 block text-sm font-medium">
          Car
        </label>
        <div className="relative">
          <select
            id="example-car"
            value={input.variantId}
            onChange={(event) => update({ variantId: event.currentTarget.value })}
            className="h-12 w-full cursor-pointer appearance-none rounded-lg border bg-card pl-3 pr-10 text-base font-semibold sm:text-sm"
          >
            {cars.map((car) => (
              <option key={car.id} value={car.id}>
                {car.name}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-3.5 size-5 text-muted-foreground"
            aria-hidden
          />
        </div>
      </div>
      <SegmentedControl
        label="Who is buying"
        value={input.ownerType}
        options={owners}
        onValueChange={(ownerType) => update({ ownerType })}
      />
      <SegmentedControl
        label="Payment"
        value={input.payment}
        options={payments}
        onValueChange={(payment) => update({ payment })}
      />
    </div>
  );
}

/** One charge; opens to why it is there and where the amount comes from. */
function ChargeRow({ line }: { line: PriceLine }) {
  return (
    <details className="group">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 py-1.5 text-sm [&::-webkit-details-marker]:hidden">
        <ChevronDown
          className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
          aria-hidden
        />
        <span className="flex-1 font-medium">{line.label}</span>
        <span className="shrink-0 font-semibold tabular-nums">
          {line.fairHigh === undefined
            ? formatRupees(line.fairAmount)
            : `${formatRupees(line.fairAmount)} – ${formatRupees(line.fairHigh)}`}
        </span>
      </summary>
      <div className="pb-3 pl-6 text-sm leading-6 text-muted-foreground">
        <p>{line.explanation}</p>
        <p className="mt-1 text-xs">Source: {line.source}</p>
      </div>
    </details>
  );
}

export function PriceAnatomy() {
  const { fair, lastChange } = useExample();

  return (
    <section id="fair-price" aria-labelledby="anatomy-title" className="py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading
          id="anatomy-title"
          eyebrow="Fair price explained"
          title="Every on-road price is three kinds of charge"
          description="Once you see them separately, you know what to check, what to compare and what to refuse. Try it with another car."
        />

        <div className="mt-10 rounded-2xl border bg-card p-5 shadow-sm sm:p-8">
          <ExampleControls />
          <div className="mt-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Fair on-road price in Hyderabad
              </p>
              <p className="font-display mt-1 text-[1.7rem] sm:text-4xl">
                <LakhRange low={fair.fairLow} high={fair.fairHigh} />
              </p>
            </div>
            <p role="status" className="max-w-xs text-sm font-medium leading-6 text-primary">
              {changeText(lastChange)}
            </p>
          </div>
          <PriceSplitBar parts={splitFairPrice(fair)} className="mt-6" />
        </div>

        <div className="mt-6 grid gap-4 lg:grid-flow-col lg:grid-cols-[1.15fr_1fr] lg:grid-rows-[auto_1fr] [&>*]:min-w-0">
          {groupByBucket(fair.lines).map(({ bucket, lines }) => {
            const { title, description, youDo } = chargeBuckets[bucket];
            return (
              <SectionCard
                key={bucket}
                id={`anatomy-${bucket}`}
                icon={look[bucket].icon}
                tone={look[bucket].tone}
                title={title}
                description={description}
                aside={
                  <div className="text-right font-extrabold">
                    <Rupees value={lines.reduce((sum, line) => sum + line.fairAmount, 0)} />
                    {bucket === "range" && "+"}
                  </div>
                }
                className={cn("flex flex-col", bucket === "fixed" && "lg:row-span-2")}
                bodyClassName="flex flex-1 flex-col"
              >
                <div className="flex-1 divide-y">
                  {lines.map((line) => (
                    <ChargeRow key={line.id} line={line} />
                  ))}
                </div>
                <p className="mt-3 rounded-lg bg-muted/60 px-3 py-2 text-sm font-medium">{youDo}</p>
              </SectionCard>
            );
          })}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Ex-showroom prices were read on {priceDate}. Every rate and its source is on the{" "}
            <Link to={routes.methodology} className="font-semibold text-primary hover:underline">
              methodology page
            </Link>
            .
          </p>
          <Button asChild>
            <a href={appLinks.calculator}>
              Price your own car
              <ArrowRight />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
