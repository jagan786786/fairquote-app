import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";

import { Rupees } from "@/components/shared/rupees";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { appLinks } from "@/config/site";
import { overchargeFor } from "@/content";
import { formatRupees } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useExample } from "../example/example-context";
import { talk } from "./talk-script";

/** Practise questioning three charges before doing it for real. */
export function ShowroomTalk() {
  const { fair, summary } = useExample();
  const panel = useRef<HTMLDivElement>(null);
  const [round, setRound] = useState(0);
  const [tried, setTried] = useState<readonly number[]>([]);

  const step = talk[round];
  const lineOf = (id: string) => fair.lines.find((line) => line.id === id)!;
  const last = tried.at(-1);
  const answer = last === undefined ? undefined : step?.replies[last];
  const won = answer?.works === true;

  const settled = talk.slice(0, won ? round + 1 : round);
  const saved = settled.reduce((sum, { lineId }) => sum + overchargeFor(lineOf(lineId)), 0);

  const goTo = (next: number) => {
    flushSync(() => {
      setRound(next);
      setTried([]);
    });
    // The button that was pressed is gone: take the keyboard to what replaced it.
    panel.current?.focus({ preventScroll: true });
  };

  return (
    <section aria-labelledby="talk-title" className="bg-card py-20 sm:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
        <div>
          <SectionHeading
            id="talk-title"
            eyebrow="At the showroom"
            title="Practise the conversation first"
            description={`The dealer wants ${formatRupees(summary.dealerTotal)} for the ${fair.variant.name}. Pick your reply to each charge.`}
          />
          <dl className="mt-8 max-w-sm">
            <dt className="text-sm font-medium text-muted-foreground">The quote now</dt>
            <dd className="font-display text-3xl sm:text-4xl">
              <Rupees value={summary.dealerTotal - saved} />
            </dd>
          </dl>
          <ul className="mt-5 max-w-sm space-y-2 text-sm">
            {talk.map(({ lineId }, index) => {
              const line = lineOf(lineId);
              const isSettled = index < settled.length;
              return (
                <li key={lineId} className="flex items-center gap-2">
                  <span
                    className={cn(
                      "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                      isSettled && "border-success bg-success text-white",
                    )}
                  >
                    {isSettled && <Check className="size-3" aria-hidden />}
                  </span>
                  <span className="flex-1">{line.label}</span>
                  <span className={cn("tabular-nums", isSettled && "font-semibold text-success")}>
                    {isSettled ? "−" : ""}
                    {formatRupees(overchargeFor(line))}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div
          ref={panel}
          tabIndex={-1}
          className="rounded-2xl border bg-background p-4 outline-none sm:p-6 lg:min-h-[27rem]"
        >
          {step ? (
            <div
              key={step.lineId}
              className="duration-300 animate-in fade-in slide-in-from-bottom-2 motion-reduce:animate-none"
            >
              <p className="text-xs font-semibold text-muted-foreground">Dealer</p>
              <p className="mt-1 max-w-md rounded-2xl rounded-tl-sm border bg-card px-4 py-3 text-lg font-medium shadow-sm">
                “{step.dealer}”
              </p>
              <p className="mt-6 text-xs font-semibold text-muted-foreground">What do you say?</p>
              <div className="mt-2 grid gap-2">
                {step.replies.map((reply, index) => {
                  const used = tried.includes(index);
                  const Mark = reply.works ? Check : X;
                  return (
                    <button
                      key={index}
                      type="button"
                      // Not `disabled`: that would drop the keyboard focus on each reply.
                      aria-disabled={won || used}
                      onClick={() => {
                        if (!won && !used) setTried([...tried, index]);
                      }}
                      className={cn(
                        "flex min-h-12 items-center gap-3 rounded-xl border bg-card px-4 py-3 text-left leading-6 transition-colors",
                        !won && !used && "cursor-pointer hover:border-primary hover:bg-accent",
                        used && reply.works && "border-success bg-success-soft",
                        used && !reply.works && "bg-muted text-muted-foreground",
                        won && !used && "opacity-60",
                      )}
                    >
                      <span className="flex-1">{reply.text ?? lineOf(step.lineId).whatToSay}</span>
                      {used && (
                        <Mark
                          className={cn(
                            "size-5 shrink-0",
                            reply.works ? "text-success" : "text-danger",
                          )}
                          aria-hidden
                        />
                      )}
                    </button>
                  );
                })}
              </div>
              <div role="status" className="mt-4 min-h-12 text-sm font-medium leading-6">
                {answer?.result}
              </div>
              {won && (
                <Button onClick={() => goTo(round + 1)}>
                  {round + 1 < talk.length ? "Next charge" : "See how you did"}
                  <ArrowRight />
                </Button>
              )}
            </div>
          ) : (
            <div className="flex h-full flex-col justify-center duration-300 animate-in fade-in motion-reduce:animate-none">
              <h3 className="font-display text-2xl">
                {formatRupees(saved)} questioned in three sentences.
              </h3>
              <p className="mt-3 max-w-lg leading-7 text-muted-foreground">
                A real dealer may still say no. Then you know what the same car costs at the next
                showroom, and you can walk. The app writes these sentences from your own quote.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild>
                  <a href={appLinks.quoteChecker}>
                    Audit your quote
                    <ArrowRight />
                  </a>
                </Button>
                <Button variant="outline" onClick={() => goTo(0)}>
                  <RotateCcw />
                  Practise again
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
