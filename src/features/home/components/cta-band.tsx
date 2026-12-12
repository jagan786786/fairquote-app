import { ArrowRight, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { appLinks, siteConfig } from "@/config/site";

export function CtaBand() {
  return (
    <section
      aria-labelledby="cta-title"
      className="my-16 rounded-2xl bg-ink px-6 py-12 text-primary-foreground sm:px-12"
    >
      <p className="flex items-center gap-2 text-sm font-medium opacity-80">
        <MapPin className="size-4" aria-hidden />
        Live for {siteConfig.region}, {siteConfig.state}
      </p>
      <h2 id="cta-title" className="font-display mt-3 max-w-2xl text-3xl leading-tight sm:text-4xl">
        Walk into the showroom knowing the number.
      </h2>
      <p className="mt-3 max-w-xl text-lg leading-8 opacity-80">
        It takes about 30 seconds to price a car, and no sign-up.
      </p>
      <Button asChild size="lg" variant="secondary" className="mt-8 h-12 px-6 text-base">
        <a href={appLinks.calculator}>
          Price your car
          <ArrowRight />
        </a>
      </Button>
    </section>
  );
}
