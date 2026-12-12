import { ChargeKinds } from "./components/charge-kinds";
import { CtaBand } from "./components/cta-band";
import { Faq } from "./components/faq";
import { Features } from "./components/features";
import { Hero } from "./components/hero";
import { HowItWorks } from "./components/how-it-works";
import { Problem } from "./components/problem";

export function HomePage() {
  return (
    <div className="container-page">
      <Hero />
      <Problem />
      <ChargeKinds />
      <HowItWorks />
      <Features />
      <Faq />
      <CtaBand />
    </div>
  );
}
