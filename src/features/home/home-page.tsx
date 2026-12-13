import { AuditExample } from "./components/audit-example";
import { CtaBand } from "./components/cta-band";
import { Faq } from "./components/faq";
import { Hero } from "./components/hero";
import { Journey } from "./components/journey";
import { PriceAnatomy } from "./components/price-anatomy";
import { Problem } from "./components/problem";
import { ToolsTour } from "./components/tools-tour";
import { Trust } from "./components/trust";

/**
 * The story of the page, top to bottom: the promise, the problem, the four steps, how a fair
 * price is built, the app itself, a marked-up quote, why to trust it, questions, and the ask.
 */
export function HomePage() {
  return (
    <>
      <Hero />
      <Problem />
      <Journey />
      <PriceAnatomy />
      <ToolsTour />
      <AuditExample />
      <Trust />
      <Faq />
      <CtaBand />
    </>
  );
}
