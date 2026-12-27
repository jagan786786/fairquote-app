import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

import { Button } from "@/components/ui/button";
import { appLinks } from "@/config/site";
import { useExample } from "../example/example-context";
import { QuoteGame } from "./quote-game";

export function Hero() {
  const { summary } = useExample();
  return (
    <section aria-labelledby="hero-title" className="container-page pt-6 sm:pt-8">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-ink via-[oklch(0.33_0.11_262)] to-primary text-white shadow-[0_24px_60px_-28px_rgb(16_34_61/0.6)]">
        <div className="relative grid items-center gap-10 px-4 py-10 sm:px-10 sm:py-12 lg:grid-cols-[1.05fr_1fr] lg:px-14">
          <div className="px-2 duration-500 animate-in fade-in slide-in-from-bottom-3 motion-reduce:animate-none sm:px-0">
            <h1
              id="hero-title"
              className="font-display text-balance text-[2.1rem] leading-[1.1] sm:text-[2.6rem] lg:text-[2.9rem]"
            >
              Know the fair price of your new car before the showroom tells you theirs.
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-lg leading-8 text-white/80">
              A dealer’s “on-road price” mixes charges you must pay with ones you can shop around
              for or refuse. {summary.flaggedLines.length} charges on this quote are too high. Can
              you find them?
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="h-12 px-6 text-base shadow-lg"
              >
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
            <p className="mt-6 max-w-md text-sm leading-6 text-white/75">
              Free with an account. Telangana’s tax rules are in; nine more states follow.
            </p>
          </div>
          <QuoteGame />
        </div>
      </div>
    </section>
  );
}
