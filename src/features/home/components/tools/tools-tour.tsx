import { ArrowRight, FileCheck2, Handshake, Store, Wallet, type LucideIcon } from "lucide-react";
import { useRef, useState, type ComponentType, type KeyboardEvent } from "react";

import { AppWindow } from "@/components/shared/app-window";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { appLinks } from "@/config/site";
import { cn } from "@/lib/utils";
import { BudgetDemo } from "./budget-demo";
import { PackDemo } from "./pack-demo";
import { QuoteAuditDemo } from "./quote-audit-demo";
import { ShowroomsDemo } from "./showrooms-demo";

type Tool = {
  id: string;
  label: string;
  icon: LucideIcon;
  title: string;
  body: string;
  href: string;
  cta: string;
  Demo: ComponentType;
};

export const tools: Tool[] = [
  {
    id: "quote-audit",
    label: "Quote audit",
    icon: FileCheck2,
    title: "Your dealer’s quote, checked line by line",
    body: "Copy in the amounts from the showroom’s proforma. Each one is compared with its fair amount as you type, and anything above fair turns red and says by how much.",
    href: appLinks.quoteChecker,
    cta: "Audit your quote",
    Demo: QuoteAuditDemo,
  },
  {
    id: "showrooms",
    label: "Showrooms",
    icon: Store,
    title: "The same car at every showroom near you",
    body: "Showrooms in reach, cheapest first, so you know where to go and what to quote back to the others. A verified price is a real, dated proforma. An estimate is only a guide, and says so.",
    href: appLinks.compare,
    cta: "Compare showrooms",
    Demo: ShowroomsDemo,
  },
  {
    id: "budget",
    label: "Cars in my budget",
    icon: Wallet,
    title: "What your money really buys",
    body: "Ex-showroom prices make cars look cheaper than they are. Set the most you want to pay in total, and see which cars fit with tax, registration and insurance included.",
    href: appLinks.budget,
    cta: "Find cars in your budget",
    Demo: BudgetDemo,
  },
  {
    id: "negotiation-pack",
    label: "Negotiation pack",
    icon: Handshake,
    title: "What to say at the showroom, written for you",
    body: "Made from your own audited quote: the price to aim for, and one calm sentence for each charge to question. Print it, copy it or send it to whoever is going with you.",
    href: appLinks.negotiationPack,
    cta: "Make your pack",
    Demo: PackDemo,
  },
];

/** A tabbed tour of the app: one tool at a time, its explanation next to a picture of it. */
export function ToolsTour() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tool = tools[active] ?? tools[0]!;
  const { Demo } = tool;

  // Arrow keys move between tabs, as in any tab list.
  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + tools.length) % tools.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="tools" aria-labelledby="tools-title" className="bg-ink py-20 text-white sm:py-24">
      <div className="container-page">
        <SectionHeading
          id="tools-title"
          eyebrow="The app"
          title="Try the tools here"
          description="Each one answers a question you’ll have on the way to the showroom. These run on the example car; the app runs them on yours."
          tone="light"
        />

        <div
          role="tablist"
          aria-label="FairQuote tools"
          onKeyDown={onKeyDown}
          className="-mx-4 mt-10 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {tools.map(({ id, label, icon: Icon }, index) => {
            const selected = index === active;
            return (
              <button
                key={id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`tool-tab-${id}`}
                aria-selected={selected}
                aria-controls={`tool-panel-${id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                className={cn(
                  "flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-all duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70",
                  selected
                    ? "border-white bg-white text-ink shadow-lg"
                    : "border-white/15 bg-white/5 text-white/75 hover:bg-white/10 hover:text-white",
                )}
              >
                <Icon className="size-4" aria-hidden />
                {label}
              </button>
            );
          })}
        </div>

        <div
          key={tool.id}
          role="tabpanel"
          id={`tool-panel-${tool.id}`}
          aria-labelledby={`tool-tab-${tool.id}`}
          className="mt-8 grid items-start gap-8 lg:gap-10 duration-300 animate-in fade-in slide-in-from-bottom-2 motion-reduce:animate-none lg:grid-cols-[1fr_1.15fr]"
        >
          <div>
            <h3 className="text-2xl font-extrabold leading-tight sm:text-3xl">{tool.title}</h3>
            <p className="mt-3 leading-7 text-white/70">{tool.body}</p>
            <Button asChild variant="secondary" className="mt-8 shadow-md">
              <a href={tool.href}>
                {tool.cta}
                <ArrowRight />
              </a>
            </Button>
          </div>
          <div className="min-w-0 text-foreground">
            <AppWindow title={`FairQuote · ${tool.label}`}>
              <Demo />
            </AppWindow>
          </div>
        </div>
      </div>
    </section>
  );
}
