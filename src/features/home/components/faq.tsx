import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";

import { SectionHeading } from "@/components/shared/section-heading";
import { appLinks, routes, siteConfig } from "@/config/site";

export const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "What does FairQuote actually do?",
    answer:
      "It works out what a new car should cost on the road for your pincode, checks your dealer’s quote against that line by line, compares showrooms near you, and gives you a short script for the lines you want removed.",
  },
  {
    question: "How is this different from car price websites?",
    answer:
      "Price websites show one on-road figure per city. FairQuote works it out for the RTO that covers your pincode, separates what you must pay from what you can negotiate, and checks the actual quote a showroom gave you.",
  },
  {
    question: "Where do your prices come from?",
    answer: (
      <>
        The ex-showroom price comes from the manufacturer’s published price list. Road tax,
        registration and fees come from Telangana’s transport rules for your RTO, and TCS from the
        Income-tax Act. Insurance is a market range, not one figure. Every line in the app names its
        source.{" "}
        <Link to={routes.methodology} className="font-medium text-primary hover:underline">
          Read the methodology
        </Link>
        .
      </>
    ),
  },
  {
    question: "Is it free? Do I need an account?",
    answer: (
      <>
        Pricing a car and auditing a quote are free. You can try every tool without signing up; sign
        in to keep your car, your checks and your preferences in one place. Your account lives in
        the app’s{" "}
        <a href={appLinks.settings} className="font-medium text-primary hover:underline">
          settings
        </a>
        , where you can download or delete your data.
      </>
    ),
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
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-16 bg-card py-20 sm:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title="Questions buyers ask"
          description="Can’t find yours? Everything about how the numbers are worked out is on the methodology page."
        />
        <div className="divide-y rounded-xl border bg-background">
          {faqs.map((faq) => (
            <details key={faq.question} className="group px-5 sm:px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown
                  className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <div className="pb-5 leading-7 text-muted-foreground">{faq.answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
