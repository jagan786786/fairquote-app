import { Check, Eye, RotateCcw } from "lucide-react";
import { useState } from "react";

import { Circled, Struck } from "@/components/shared/pen-marks";
import { overchargeFor, type PriceLine } from "@/content";
import { formatLakhRange, formatRupees } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useExample } from "../example/example-context";

/** A dealer's paper mixes the charges, so the extras aren't together at the end. */
const PAPER_ORDER = [
  "ex-showroom",
  "insurance",
  "road-tax",
  "registration",
  "handling",
  "road-safety-cess",
  "hsrp",
  "accessories",
  "smart-card",
  "tcs",
  "hypothecation",
];

function noteFor(line: PriceLine): string {
  if (line.bucket === "range") {
    return `Fair is ${formatRupees(line.fairAmount)} to ${formatRupees(line.fairHigh ?? line.fairAmount)} for the same cover.`;
  }
  return line.bucket === "optional"
    ? `${line.label}: you can refuse this.`
    : `${line.label}: must pay, the same everywhere.`;
}

function Amount({ line, marked }: { line: PriceLine; marked: boolean }) {
  const amount = formatRupees(line.dealerAmount);
  if (!marked) return amount;
  if (line.bucket === "range") return <Circled>{amount}</Circled>;
  if (line.bucket === "optional") return <Struck>{amount}</Struck>;
  return (
    <span className="inline-flex items-center gap-1.5">
      <Check className="size-3.5 text-success" aria-hidden />
      {amount}
    </span>
  );
}

/**
 * The hero: a dealer's quote and a red pen. The visitor taps the charges they would question;
 * the pen marks each one the way FairQuote would.
 */
export function QuoteGame() {
  const { fair, summary } = useExample();
  const [marked, setMarked] = useState<readonly string[]>([]);

  const lines = [...fair.lines].sort(
    (left, right) => PAPER_ORDER.indexOf(left.id) - PAPER_ORDER.indexOf(right.id),
  );
  const flagged = summary.flaggedLines;
  const found = flagged.filter((line) => marked.includes(line.id));
  const foundAmount = found.reduce((sum, line) => sum + overchargeFor(line), 0);
  const done = found.length === flagged.length;
  const last = fair.lines.find((line) => line.id === marked.at(-1));

  const mark = (id: string) =>
    setMarked((before) => [...before.filter((other) => other !== id), id]);
  const showAll = () =>
    setMarked((before) => [...new Set([...before, ...flagged.map((line) => line.id)])]);

  return (
    <div className="relative mx-auto w-full max-w-[440px] text-foreground">
      <div
        aria-hidden
        className="paper absolute inset-0 hidden translate-x-3 translate-y-2 rotate-[3deg] opacity-60 sm:block"
      />
      <div className="paper relative px-4 pb-4 pt-5 sm:px-6">
        <div className="flex items-start justify-between gap-3 border-b border-dashed pb-3">
          <div>
            <p className="text-xs font-semibold text-muted-foreground">
              Example dealer quote, Hyderabad
            </p>
            <p className="mt-0.5 font-semibold">{fair.variant.name}</p>
          </div>
          <div
            className={cn(
              "min-w-[6.25rem] shrink-0 rounded-md border-[3px] border-double px-2 py-1 text-center transition-colors duration-300",
              done
                ? "rotate-6 border-success text-success motion-safe:animate-stamp"
                : "border-border text-muted-foreground",
            )}
          >
            <p className="text-[11px] font-bold">
              {found.length} of {flagged.length} found
            </p>
            <p className="font-display text-base leading-tight tabular-nums">
              {formatRupees(foundAmount)}
            </p>
          </div>
        </div>

        <ul className="divide-y divide-dashed text-sm">
          {lines.map((line) => {
            const isMarked = marked.includes(line.id);
            return (
              <li key={line.id}>
                <button
                  type="button"
                  aria-pressed={isMarked}
                  onClick={() => mark(line.id)}
                  className="-mx-2 flex min-h-9 w-[calc(100%+1rem)] cursor-pointer items-center justify-between gap-4 rounded px-2 text-left transition-colors hover:bg-highlight/40 focus-visible:outline-offset-0"
                >
                  <span>{line.label}</span>
                  <span className="shrink-0 tabular-nums">
                    <Amount line={line} marked={isMarked} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-1 flex items-center justify-between border-t-2 border-ink pt-2.5">
          <span className="text-sm font-semibold">On-road total</span>
          <span className="font-semibold tabular-nums">
            {done ? (
              <Struck>{formatRupees(summary.dealerTotal)}</Struck>
            ) : (
              formatRupees(summary.dealerTotal)
            )}
          </span>
        </div>

        {/* The margin of the paper: always the same height, so nothing moves while you mark. */}
        <div role="status" className="mt-2 flex min-h-16 items-center justify-end text-right">
          <p
            key={done ? "done" : last?.id}
            className={cn(
              "-rotate-1 font-hand text-[17px] font-bold leading-tight motion-safe:animate-ink-in",
              done || last?.bucket === "fixed" ? "text-success" : "text-danger",
            )}
          >
            {done
              ? `A fair total is ${formatLakhRange(fair.fairLow, fair.fairHigh)}.`
              : last
                ? noteFor(last)
                : "Tap a charge you would question."}
          </p>
        </div>

        <div className="flex justify-end border-t border-dashed pt-2 text-sm">
          <button
            type="button"
            onClick={done ? () => setMarked([]) : showAll}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md px-2 font-semibold text-primary hover:underline"
          >
            {done ? (
              <>
                <RotateCcw className="size-4" aria-hidden />
                Start again
              </>
            ) : (
              <>
                <Eye className="size-4" aria-hidden />
                Show me all {flagged.length}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
