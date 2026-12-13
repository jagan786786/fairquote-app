import {
  ArrowRight,
  Ban,
  BookOpenCheck,
  Equal,
  FileCheck2,
  Info,
  Plus,
  Scale,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { SectionCard } from "@/components/shared/section-card";
import { toneChip, type Tone } from "@/components/shared/stat-tile";
import { Button } from "@/components/ui/button";
import { appLinks } from "@/config/site";
import { calculateFairPrice, roadTaxRate, sources, telanganaRules } from "@/content";
import { formatLakhRange, formatRupees } from "@/lib/format";
import { cn } from "@/lib/utils";

const example = calculateFairPrice();
const exShowroom = example.variant.exShowroom;
const amountOf = (id: string) => example.lines.find((line) => line.id === id)?.fairAmount ?? 0;
const pct = (rate: number) => `${String(Number((rate * 100).toFixed(2)))}%`;
const rules = telanganaRules;

const mustPayRows: { charge: string; how: ReactNode; example: number; source: string }[] = [
  {
    charge: "Ex-showroom price",
    how: "The manufacturer’s published price for the exact variant, in Telangana.",
    example: amountOf("ex-showroom"),
    source: "Manufacturer price list",
  },
  {
    charge: "Road tax",
    how: (
      <>
        A share of the ex-showroom price, by price slab (below). This car is in the{" "}
        {pct(roadTaxRate(exShowroom))} slab.
      </>
    ),
    example: amountOf("road-tax"),
    source: sources.roadTax,
  },
  {
    charge: "Road safety cess",
    how: `A fixed ${formatRupees(rules.roadSafetyCess)} on every new car at first registration, from 1 March 2026.`,
    example: amountOf("road-safety-cess"),
    source: sources.roadSafetyCess,
  },
  {
    charge: "Registration fee",
    how: "The RTO’s fee to register a new car.",
    example: amountOf("registration"),
    source: sources.registration,
  },
  {
    charge: "Number plates (HSRP)",
    how: "High-security registration plates, required on every new car.",
    example: amountOf("hsrp"),
    source: sources.hsrp,
  },
  {
    charge: "RC smart card",
    how: "The registration certificate printed as a card.",
    example: amountOf("smart-card"),
    source: sources.smartCard,
  },
  {
    charge: "TCS",
    how: `${pct(rules.tcsRate)} of the price when it’s above ₹10 lakh. It isn’t a cost: you claim it back against your income tax.`,
    example: amountOf("tcs"),
    source: sources.tcs,
  },
  {
    charge: "Hypothecation",
    how: "Recording the lender on the RC. Only when you buy on a loan.",
    example: amountOf("hypothecation"),
    source: sources.hypothecation,
  },
];

function Term({
  icon: Icon,
  tone,
  title,
  value,
}: {
  icon: LucideIcon;
  tone: Tone;
  title: string;
  value: string;
}) {
  return (
    <div className="flex flex-1 items-center gap-3 rounded-xl border bg-card p-4 shadow-sm">
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-lg",
          toneChip[tone],
        )}
      >
        <Icon className="size-5" aria-hidden />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-medium text-muted-foreground">{title}</p>
        <p className="font-extrabold tabular-nums">{value}</p>
      </div>
    </div>
  );
}

function Operator({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <span className="flex justify-center text-muted-foreground" aria-label={label}>
      <Icon className="size-5" />
    </span>
  );
}

export function MethodologyPage() {
  return (
    <>
      <section className="border-b bg-card">
        <div className="container-page py-14 sm:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Methodology</p>
          <h1 className="mt-2 max-w-3xl text-balance text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            How we work out a fair on-road price
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">
            Every number is either set by a published rule, compared against the market, or a dealer
            extra you can refuse. Here are the rules we use for Telangana, with the{" "}
            {example.variant.name} bought on a loan as a worked example.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <a href={appLinks.calculator}>
                Price your car
                <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={appLinks.quoteChecker}>
                <FileCheck2 />
                Audit a quote
              </a>
            </Button>
          </div>
        </div>
      </section>

      <div className="container-page space-y-14 py-14 sm:py-16">
        <section aria-labelledby="formula-title">
          <h2 id="formula-title" className="text-2xl font-extrabold tracking-tight">
            The formula
          </h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            A fair on-road price is a range, because insurance is bought on the market. Everything
            else is either fixed or optional.
          </p>
          <div className="mt-6 grid items-center gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1.2fr]">
            <Term
              icon={ShieldCheck}
              tone="success"
              title="Must pay"
              value={formatRupees(example.fixedTotal)}
            />
            <Operator icon={Plus} label="plus" />
            <Term
              icon={Scale}
              tone="warning"
              title="Insurance (market range)"
              value={`${formatRupees(example.insuranceLow)} – ${formatRupees(example.insuranceHigh)}`}
            />
            <Operator icon={Plus} label="plus" />
            <Term icon={Ban} tone="danger" title="Dealer add-ons" value="₹0" />
            <Operator icon={Equal} label="equals" />
            <Term
              icon={BookOpenCheck}
              tone="primary"
              title="Fair on-road price"
              value={formatLakhRange(example.fairLow, example.fairHigh)}
            />
          </div>
        </section>

        <SectionCard
          id="must-pay"
          icon={ShieldCheck}
          tone="success"
          title="1. Must pay: the same at every showroom"
          description="Set by law or the manufacturer. Check that each one is there and correct; there’s nothing to negotiate."
          aside={
            <div className="text-right">
              <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                Example
              </p>
              <p className="font-extrabold tabular-nums">{formatRupees(example.fixedTotal)}</p>
            </div>
          }
          bodyClassName="p-0 sm:p-0"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[44rem] text-sm">
              <thead>
                <tr className="border-b bg-muted/30 text-left text-xs text-muted-foreground">
                  <th scope="col" className="px-5 py-2.5 font-medium sm:px-6">
                    Charge
                  </th>
                  <th scope="col" className="px-3 py-2.5 font-medium">
                    How it’s worked out
                  </th>
                  <th scope="col" className="px-3 py-2.5 text-right font-medium">
                    Example
                  </th>
                  <th scope="col" className="px-5 py-2.5 font-medium sm:px-6">
                    Source
                  </th>
                </tr>
              </thead>
              <tbody>
                {mustPayRows.map((row) => (
                  <tr key={row.charge} className="border-b align-top last:border-0">
                    <th scope="row" className="px-5 py-3 text-left font-semibold sm:px-6">
                      {row.charge}
                    </th>
                    <td className="px-3 py-3 leading-6 text-muted-foreground">{row.how}</td>
                    <td className="whitespace-nowrap px-3 py-3 text-right font-semibold tabular-nums">
                      {formatRupees(row.example)}
                    </td>
                    <td className="px-5 py-3 text-xs leading-5 text-muted-foreground sm:px-6">
                      {row.source}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        <div className="grid gap-6 lg:grid-cols-2 [&>*]:min-w-0">
          <SectionCard
            id="road-tax-slabs"
            icon={Info}
            title="Road tax slabs in Telangana"
            description="For cars owned by an individual, on the ex-showroom price."
            bodyClassName="p-0 sm:p-0"
          >
            <ul className="divide-y">
              {rules.roadTaxSlabs.map((slab) => {
                const current = roadTaxRate(exShowroom) === slab.rate;
                return (
                  <li
                    key={slab.label}
                    className={cn(
                      "flex items-center justify-between px-5 py-3 sm:px-6",
                      current && "bg-accent/60",
                    )}
                  >
                    <span className="text-sm font-medium">
                      {slab.label}
                      {current && (
                        <span className="ml-2 text-xs font-semibold text-primary">
                          ← the example car
                        </span>
                      )}
                    </span>
                    <span className="font-extrabold tabular-nums">{pct(slab.rate)}</span>
                  </li>
                );
              })}
            </ul>
            <p className="flex gap-2 border-t bg-muted/30 px-5 py-3 text-xs leading-5 text-muted-foreground sm:px-6">
              <Zap className="mt-0.5 size-3.5 shrink-0 text-success" aria-hidden />
              Electric cars registered up to 31 December 2026 pay no road tax or registration fee
              under the state’s EV policy. Company-owned cars follow different rates, which we don’t
              calculate yet.
            </p>
          </SectionCard>

          <SectionCard
            id="insurance"
            icon={Scale}
            tone="warning"
            title="2. Insurance: shop around"
            description="Insurers price the same cover differently, so we give a range, not one figure."
          >
            <p className="text-sm leading-6 text-muted-foreground">
              For comprehensive cover with zero depreciation, Hyderabad premiums in our sample run
              from <strong className="text-foreground">{pct(rules.insuranceLow)}</strong> to{" "}
              <strong className="text-foreground">{pct(rules.insuranceHigh)}</strong> of the
              ex-showroom price. For the example car that’s{" "}
              <strong className="text-foreground">
                {formatRupees(example.insuranceLow)} – {formatRupees(example.insuranceHigh)}
              </strong>
              .
            </p>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Showrooms often quote more. Ask another insurer for the same IDV and add-ons, then ask
              the showroom to match it or remove insurance from the quote.
            </p>
          </SectionCard>
        </div>

        <SectionCard
          id="add-ons"
          icon={Ban}
          tone="danger"
          title="3. Dealer add-ons: fair price ₹0"
          description="None of these are needed to register the car. Keep what you chose; ask to remove the rest."
        >
          <ul className="grid gap-3 sm:grid-cols-3">
            {[
              [
                "Accessory packages",
                "Mats, covers and trims bundled in. Ask for an itemised list.",
              ],
              ["Handling or logistics fees", "Not a government fee. Ask for it to be removed."],
              [
                "Extended warranty",
                "Optional. Compare its price and terms with the maker’s own plan.",
              ],
            ].map(([title, body]) => (
              <li key={title} className="rounded-lg border bg-background p-4">
                <p className="text-sm font-bold">{title}</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{body}</p>
              </li>
            ))}
          </ul>
        </SectionCard>

        <section
          aria-labelledby="limits-title"
          className="rounded-xl border border-warning/30 bg-warning-soft/40 p-6"
        >
          <h2 id="limits-title" className="flex items-center gap-2 font-bold">
            <Info className="size-4 text-warning" aria-hidden />
            What these numbers can’t tell you yet
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-muted-foreground">
            <li>
              Road tax rates come from a secondary source (April 2026), and the registration, HSRP,
              smart card and hypothecation fees are indicative. We’re checking each against the
              official notifications.
            </li>
            <li>We cover Telangana only, for cars owned by an individual.</li>
            <li>
              Prices change. A fair price is for the day you check it; always confirm the final
              proforma with your dealer before you pay.
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
