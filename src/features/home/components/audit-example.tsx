import {
  ArrowRight,
  BadgeCheck,
  Check,
  CircleDashed,
  PenLine,
  type LucideIcon,
} from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { appLinks } from "@/config/site";
import { useInView } from "@/hooks/use-in-view";
import { formatRupees } from "@/lib/format";
import { cn } from "@/lib/utils";
import { sampleSummary } from "../sample";
import { ProformaSheet } from "./proforma-sheet";

const legend: { icon: LucideIcon; tone: string; title: string; body: string }[] = [
  {
    icon: Check,
    tone: "text-success",
    title: "Green tick",
    body: "Fixed by law or the manufacturer, and charged correctly.",
  },
  {
    icon: CircleDashed,
    tone: "text-danger",
    title: "Circled amount",
    body: "A market price that’s high. The note gives a fair figure to compare.",
  },
  {
    icon: PenLine,
    tone: "text-danger",
    title: "Struck out",
    body: "A dealer extra you didn’t ask for. Its fair price is ₹0.",
  },
  {
    icon: BadgeCheck,
    tone: "text-success",
    title: "Stamp",
    body: "The total you can question, and the fair on-road figure under the total.",
  },
];

export function AuditExample() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section aria-labelledby="example-title" className="bg-card py-20 sm:py-24">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHeading
            id="example-title"
            eyebrow="An audit, on paper"
            title="What a marked-up quote looks like"
            description={
              <>
                This is the sample Thar proforma after FairQuote has checked it. Three lines were
                above fair, worth{" "}
                <strong className="font-semibold text-foreground">
                  {formatRupees(sampleSummary.overcharge)}
                </strong>{" "}
                in total. In the app, the same audit is a table you can open line by line.
              </>
            }
          />
          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            {legend.map(({ icon: Icon, tone, title, body }) => (
              <div key={title} className="flex gap-3">
                <Icon className={cn("mt-0.5 size-5 shrink-0", tone)} aria-hidden />
                <div>
                  <dt className="text-sm font-bold">{title}</dt>
                  <dd className="mt-0.5 text-sm leading-6 text-muted-foreground">{body}</dd>
                </div>
              </div>
            ))}
          </dl>
          <Button asChild className="mt-8">
            <a href={appLinks.quoteChecker}>
              Audit your own quote
              <ArrowRight />
            </a>
          </Button>
        </div>
        {/* The pen marks animate in once the sheet is on screen. */}
        <div ref={ref} className={cn(!inView && "[&_*]:[animation-play-state:paused]")}>
          <ProformaSheet />
        </div>
      </div>
    </section>
  );
}
