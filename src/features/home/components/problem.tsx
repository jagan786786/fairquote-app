import { Layers, MapPinned, Receipt, type LucideIcon } from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { toneChip, type Tone } from "@/components/shared/stat-tile";
import { cn } from "@/lib/utils";

const problems: { icon: LucideIcon; tone: Tone; title: string; body: string }[] = [
  {
    icon: Layers,
    tone: "danger",
    title: "Everything is in one number",
    body: "Showrooms quote a single “on-road price”. Insurance, accessories and handling fees sit inside it, so you can’t see which parts you’re allowed to question.",
  },
  {
    icon: MapPinned,
    tone: "warning",
    title: "Price sites stop at the city",
    body: "Aggregators show one figure for Hyderabad. Road tax and fees follow your RTO, and two showrooms a few kilometres apart can quote very different totals for the same car.",
  },
  {
    icon: Receipt,
    tone: "primary",
    title: "Some charges aren’t required at all",
    body: "Handling fees, bundled accessories and extended warranties are dealer extras. You can ask for them to be removed, but only if you know which lines they are.",
  },
];

export function Problem() {
  return (
    <section aria-labelledby="problem-title" className="py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading
          id="problem-title"
          eyebrow="The problem"
          title="A car quote is hard to check on your own"
          description="Most buyers sign without knowing which parts of the price are fixed by law and which were added by the showroom."
        />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {problems.map(({ icon: Icon, tone, title, body }) => (
            <li
              key={title}
              className="rounded-xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
            >
              <span
                className={cn(
                  "flex size-11 items-center justify-center rounded-lg",
                  toneChip[tone],
                )}
              >
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-bold">{title}</h3>
              <p className="mt-2 leading-7 text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
