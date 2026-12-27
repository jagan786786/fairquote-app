import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";

import { SectionHeading } from "@/components/shared/section-heading";
import { appLinks, routes, siteConfig } from "@/config/site";

export const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "What does FairQuote actually do?",
    answer:
      "It works out what a new car should cost on the road where you live, checks your dealer’s quote against that line by line, compares showrooms near you, and gives you a short script for the lines you want removed.",
  },
  {
    question: "How is this different from car price websites?",
    answer:
      "Price websites show one on-road figure per city. FairQuote works it out from your state’s rules and who is buying, separates what you must pay from what you can negotiate, and checks the actual quote a showroom gave you.",
  },
  {
    question: "Where do your prices come from?",
    answer: (
      <>
        Road tax comes from the state’s own order, registration fees from the Central Motor Vehicles
        Rules, and TCS from the Income-tax Act. Each ex-showroom price names where and when we read
        it. Insurance is a market range, not one figure.{" "}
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
        Yes, it’s free. You need a free account, made with Google or your email in under a minute,
        so your car, your checks and your preferences are kept together on any device. Your account
        lives in the app’s{" "}
        <a href={appLinks.settings} className="font-medium text-primary hover:underline">
          settings
        </a>
        , where you can download your data or delete your account.
      </>
    ),
  },
  {
    question: "Will dealers get my number?",
    answer:
      "Only if you want one to. You can price cars and audit quotes without giving a number. If you ask a showroom to contact you, book a test drive or accept a private offer, that one showroom gets your name and number, after you agree.",
  },
  {
    question: "Which states do you cover?",
    answer: `${siteConfig.state} first. You can already set the app to ${siteConfig.nextStates.slice(0, -1).join(", ")} or ${siteConfig.nextStates.at(-1) ?? ""}, but prices there appear only once we have that state’s tax rules and real prices.`,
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
    <section id="faq" aria-labelledby="faq-title" className="bg-card py-20 sm:py-24">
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
