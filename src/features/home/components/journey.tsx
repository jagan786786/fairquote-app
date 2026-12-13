import { FileCheck2, Handshake, IndianRupee, Store, type LucideIcon } from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { appLinks } from "@/config/site";

const steps: { icon: LucideIcon; title: string; body: string; href: string; cta: string }[] = [
  {
    icon: IndianRupee,
    title: "Know the fair price",
    body: "Pick the car and the pincode you’ll buy in. You get the charges you must pay and a fair range for insurance.",
    href: appLinks.calculator,
    cta: "Price a car",
  },
  {
    icon: FileCheck2,
    title: "Audit the dealer’s quote",
    body: "Copy in the amounts from the showroom’s proforma. Every line above fair turns red with how much.",
    href: appLinks.quoteChecker,
    cta: "Audit a quote",
  },
  {
    icon: Store,
    title: "Compare showrooms",
    body: "See the same car at dealers near you, cheapest first, with verified quotes labelled apart from estimates.",
    href: appLinks.compare,
    cta: "Compare",
  },
  {
    icon: Handshake,
    title: "Negotiate with a pack",
    body: "Take your target price and a short, polite script for each line to question. Print it or share it.",
    href: appLinks.negotiationPack,
    cta: "See a pack",
  },
];

export function Journey() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="journey-title"
      className="scroll-mt-16 bg-card py-20 sm:py-24"
    >
      <div className="container-page">
        <SectionHeading
          id="journey-title"
          eyebrow="How it works"
          title="Four steps from first price to signing"
          description="The app follows the way you actually buy a car. Each step works on its own, and each one makes the next easier."
          align="center"
        />
        <ol className="relative mt-14 grid gap-8 md:grid-cols-4 md:gap-6">
          {/* The line that joins the steps on desktop. */}
          <span
            aria-hidden
            className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-0.5 bg-gradient-to-r from-primary/20 via-primary/50 to-primary/20 md:block"
          />
          {steps.map(({ icon: Icon, title, body, href, cta }, index) => (
            <li
              key={title}
              className="relative flex gap-4 md:flex-col md:items-center md:text-center"
            >
              <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_0_0_6px_var(--color-card)]">
                <Icon className="size-5" aria-hidden />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground md:mt-4">
                  Step {index + 1}
                </p>
                <h3 className="mt-1 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p>
                <a
                  href={href}
                  className="mt-3 inline-block text-sm font-semibold text-primary hover:underline"
                >
                  {cta} →
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
