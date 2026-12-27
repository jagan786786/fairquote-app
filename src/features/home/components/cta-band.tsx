import { ArrowRight, FileCheck2, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { appLinks, siteConfig } from "@/config/site";

export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="py-20 sm:py-24">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-ink via-[oklch(0.3_0.09_262)] to-primary px-6 py-14 text-center text-white sm:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-white/10 blur-3xl"
          />
          <p className="relative inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
            <MapPin className="size-3.5" aria-hidden />
            {siteConfig.state} first, {siteConfig.nextStates.length} more states to follow
          </p>
          <h2
            id="cta-title"
            className="relative mx-auto mt-4 max-w-2xl text-balance font-display text-[1.75rem] leading-tight sm:text-[2.15rem]"
          >
            Walk into the showroom knowing the number.
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-lg leading-8 text-white/75">
            Create a free account with Google or your email, then price your car or check the quote
            you already have.
          </p>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" variant="secondary" className="h-12 px-6 text-base shadow-lg">
              <a href={appLinks.signUp}>
                Create a free account
                <ArrowRight />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="h-12 px-6 text-base text-white hover:bg-white/10 hover:text-white"
            >
              <a href={appLinks.quoteChecker}>
                <FileCheck2 />I already have a quote
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
