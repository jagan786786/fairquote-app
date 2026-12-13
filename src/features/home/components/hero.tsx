import { ArrowRight, BadgeCheck, Clock, ShieldCheck } from "lucide-react";
import { Link } from "react-router";

import { Button } from "@/components/ui/button";
import { appLinks } from "@/config/site";
import { formatRupees } from "@/lib/format";
import { sampleSummary } from "../sample";
import { AppPreview } from "./app-preview";

const promises = [
  { icon: Clock, text: "About 30 seconds to price a car" },
  { icon: ShieldCheck, text: "Never shared with dealers" },
  { icon: BadgeCheck, text: "Every number names its source" },
];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-gradient-to-br from-ink via-[oklch(0.3_0.09_262)] to-primary text-white"
    >
      {/* Soft light behind the preview. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-10 size-[38rem] rounded-full bg-[oklch(0.65_0.17_260/0.35)] blur-3xl"
      />
      <div className="container-page relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        <div className="duration-500 animate-in fade-in slide-in-from-bottom-3 motion-reduce:animate-none">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold">
            <span className="size-1.5 rounded-full bg-[oklch(0.8_0.16_150)]" aria-hidden />
            New cars in Hyderabad, Telangana
          </p>
          <h1
            id="hero-title"
            className="mt-5 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]"
          >
            Know the fair price of your new car before the showroom tells you theirs.
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-8 text-white/75">
            A dealer’s “on-road price” mixes charges you must pay, charges you can shop around for
            and extras you can refuse. FairQuote separates them, line by line, for your car and your
            pincode.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" variant="secondary" className="h-12 px-6 text-base shadow-lg">
              <a href={appLinks.calculator}>
                Price your car
                <ArrowRight />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="h-12 px-6 text-base text-white hover:bg-white/10 hover:text-white"
            >
              <Link to="/#how-it-works">See how it works</Link>
            </Button>
          </div>
          <ul className="mt-8 flex flex-col gap-x-6 gap-y-2.5 text-sm text-white/75 sm:flex-row sm:flex-wrap">
            {promises.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon className="size-4 text-[oklch(0.8_0.11_255)]" aria-hidden />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <figure className="duration-700 animate-in fade-in slide-in-from-bottom-6 motion-reduce:animate-none">
          <AppPreview />
          <figcaption className="mt-4 text-center text-sm text-white/65">
            A sample Thar quote in Kondapur:{" "}
            <strong className="font-semibold text-white">
              {formatRupees(sampleSummary.overcharge)} above fair
            </strong>
            , across {sampleSummary.flaggedLines.length} lines.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
