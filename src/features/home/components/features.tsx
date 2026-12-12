import {
  ArrowUpRight,
  FileCheck2,
  Handshake,
  IndianRupee,
  LayoutDashboard,
  Store,
  type LucideIcon,
} from "lucide-react";

import { appLinks } from "@/config/site";

const features: { href: string; title: string; description: string; icon: LucideIcon }[] = [
  {
    href: appLinks.calculator,
    title: "Fair price",
    description:
      "Pick a car and your pincode. We apply your state’s road tax, registration, TCS and fees for that RTO, and add a market range for insurance.",
    icon: IndianRupee,
  },
  {
    href: appLinks.quoteChecker,
    title: "Quote audit",
    description:
      "Type in the dealer’s proforma. Every line is marked must pay, shop around or refuse, with the total you’re being overcharged.",
    icon: FileCheck2,
  },
  {
    href: appLinks.compare,
    title: "Showroom comparison",
    description:
      "Nearby dealers ranked by effective price, with verified quotes labelled apart from estimates.",
    icon: Store,
  },
  {
    href: appLinks.negotiationPack,
    title: "Negotiation pack",
    description:
      "The fair total and a short, calm script built from your own quote. Print it or share it on WhatsApp.",
    icon: Handshake,
  },
  {
    href: appLinks.home,
    title: "Your dashboard",
    description:
      "Your car, your recent price checks and a four-step plan that always shows the next thing to do.",
    icon: LayoutDashboard,
  },
];

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="border-t border-ink/15 py-16"
    >
      <h2 id="features-title" className="font-display text-3xl leading-tight sm:text-4xl">
        What’s in the app
      </h2>
      <p className="mt-3 max-w-xl text-lg leading-8 text-muted-foreground">
        Five tools that follow the way you actually buy a car, from first price to final signature.
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ href, title, description, icon: Icon }) => (
          <li key={title}>
            <a
              href={href}
              className="group flex h-full flex-col rounded-xl border bg-card p-6 transition-shadow hover:shadow-md"
            >
              <span className="flex size-11 items-center justify-center rounded-lg bg-accent text-primary">
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="mt-5 flex items-center gap-1 text-lg font-bold group-hover:text-primary">
                {title}
                <ArrowUpRight
                  className="size-4 opacity-0 transition-opacity group-hover:opacity-100"
                  aria-hidden
                />
              </span>
              <span className="mt-2 leading-7 text-muted-foreground">{description}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
