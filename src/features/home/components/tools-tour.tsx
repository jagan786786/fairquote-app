import {
  ArrowRight,
  Check,
  FileCheck2,
  Handshake,
  IndianRupee,
  Store,
  type LucideIcon,
} from "lucide-react";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { AppWindow } from "@/components/shared/app-window";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { appLinks } from "@/config/site";
import { cn } from "@/lib/utils";
import { FairPriceMock, PackMock, QuoteAuditMock, ShowroomsMock } from "./tool-mocks";

type Tool = {
  id: string;
  label: string;
  icon: LucideIcon;
  title: string;
  body: string;
  points: string[];
  href: string;
  cta: string;
  screen: string;
  mock: ReactNode;
};

export const tools: Tool[] = [
  {
    id: "fair-price",
    label: "Fair price",
    icon: IndianRupee,
    title: "The on-road price your car should cost",
    body: "Choose the car, the pincode you’ll buy in, whether you’re buying as yourself or a company, and cash or loan. FairQuote applies Telangana’s rules for that RTO.",
    points: [
      "Four numbers at a glance: fair on-road, must pay, insurance from, add-ons at ₹0",
      "A bar that shows where the money goes: car, taxes and registration, insurance",
      "Every line opens to the rule and the source behind it",
    ],
    href: appLinks.calculator,
    cta: "Price a car",
    screen: "Fair price",
    mock: <FairPriceMock />,
  },
  {
    id: "quote-audit",
    label: "Quote audit",
    icon: FileCheck2,
    title: "Your dealer’s quote, checked line by line",
    body: "Copy in the amounts from the showroom’s proforma. They’re grouped the way charges behave, and each one is compared with its fair amount as you type.",
    points: [
      "Lines above fair turn red and say by how much",
      "A live panel keeps the quote total and the overcharge in view",
      "The result lists what to question, with a reason for each",
    ],
    href: appLinks.quoteChecker,
    cta: "Audit a quote",
    screen: "Quote audit",
    mock: <QuoteAuditMock />,
  },
  {
    id: "showrooms",
    label: "Showrooms",
    icon: Store,
    title: "The same car at every showroom near you",
    body: "Dealers within your radius, ranked by effective on-road price, so you know where to go first and what to quote back to the others.",
    points: [
      "Cheapest first, with how far each one is above the best",
      "Verified quotes (a real dated proforma) labelled apart from estimates",
      "Distance and area for each dealer",
    ],
    href: appLinks.compare,
    cta: "Compare showrooms",
    screen: "Showrooms",
    mock: <ShowroomsMock />,
  },
  {
    id: "negotiation-pack",
    label: "Negotiation pack",
    icon: Handshake,
    title: "What to say at the showroom, written for you",
    body: "Built from your own quote: the fair total to aim for, how much you could save, and a short, polite line for each charge you want removed or reviewed.",
    points: [
      "Your target price and possible savings at the top",
      "One calm sentence per flagged line",
      "Share it on WhatsApp, copy it, or print it as a PDF",
    ],
    href: appLinks.negotiationPack,
    cta: "See a pack",
    screen: "Negotiation pack",
    mock: <PackMock />,
  },
];

/** A tabbed tour of the app: one tool at a time, its explanation next to a picture of it. */
export function ToolsTour() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tool = tools[active] ?? tools[0]!;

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
    <section
      id="tools"
      aria-labelledby="tools-title"
      className="scroll-mt-16 bg-ink py-20 text-white sm:py-24"
    >
      <div className="container-page">
        <SectionHeading
          id="tools-title"
          eyebrow="The app"
          title="Four tools, one purchase"
          description="Each tool answers one question you’ll have on the way to the showroom. Pick one to see what it shows."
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
                  "flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-all duration-200",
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
          className="mt-8 grid items-center gap-10 duration-300 animate-in fade-in slide-in-from-bottom-2 motion-reduce:animate-none lg:grid-cols-[1fr_1.15fr]"
        >
          <div>
            <h3 className="text-2xl font-extrabold leading-tight sm:text-3xl">{tool.title}</h3>
            <p className="mt-3 leading-7 text-white/70">{tool.body}</p>
            <ul className="mt-6 space-y-3">
              {tool.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-6">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[oklch(0.8_0.16_150/0.2)] text-[oklch(0.85_0.15_150)]">
                    <Check className="size-3" aria-hidden />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <Button asChild variant="secondary" className="mt-8 shadow-md">
              <a href={tool.href}>
                {tool.cta}
                <ArrowRight />
              </a>
            </Button>
          </div>
          <div aria-hidden className="text-foreground">
            <AppWindow title={`FairQuote · ${tool.screen}`}>{tool.mock}</AppWindow>
          </div>
        </div>
      </div>
    </section>
  );
}
