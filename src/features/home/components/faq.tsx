import { ChevronDown } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { routes, siteConfig } from "@/config/site";

export const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "Where do your prices come from?",
    answer: (
      <>
        The ex-showroom price comes from the manufacturer’s published price list. Road tax,
        registration and fees come from the state’s transport rules for your RTO, and TCS from the
        Income-tax Act. Insurance is a market range, not one figure. Every line in the app names its
        source.{" "}
        <Link href={routes.methodology} className="font-medium text-primary hover:underline">
          Read the methodology
        </Link>
        .
      </>
    ),
  },
  {
    question: "Is FairQuote free?",
    answer: "Yes. Checking a price or a quote costs nothing and needs no sign-up.",
  },
  {
    question: "Do you share my number with dealers?",
    answer:
      "No. You don’t need to give a phone number to use the tools, and we never sell or pass contact details to showrooms.",
  },
  {
    question: "Which cities do you cover?",
    answer: `${siteConfig.region}, ${siteConfig.state}, for now. More cities follow once their state tax rules and showroom prices are verified.`,
  },
  {
    question: "Can a dealer really remove a charge?",
    answer:
      "Statutory charges such as road tax, registration and TCS can’t be negotiated. Dealer add-ons such as accessory packs, handling or logistics fees and extended warranties are optional, and you can ask for them to be removed.",
  },
  {
    question: "Is the price you show final?",
    answer:
      "It’s a fair estimate for the date you check. Rules and manufacturer prices change, so always confirm the final proforma with your dealer before paying.",
  },
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-ink/15 py-16">
      <h2 id="faq-title" className="font-display text-3xl leading-tight sm:text-4xl">
        Questions buyers ask
      </h2>
      <div className="mt-8 divide-y border-y">
        {faqs.map((faq) => (
          <details key={faq.question} className="group py-1">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
              {faq.question}
              <ChevronDown
                className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <div className="max-w-3xl pb-5 leading-7 text-muted-foreground">{faq.answer}</div>
          </details>
        ))}
      </div>
    </section>
  );
}
