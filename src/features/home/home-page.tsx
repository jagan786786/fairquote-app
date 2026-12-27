import { CtaBand } from "./components/cta-band";
import { Faq } from "./components/faq";
import { Hero } from "./components/hero";
import { Journey } from "./components/journey";
import { MoreTools } from "./components/more-tools";
import { PriceAnatomy } from "./components/price-anatomy";
import { Problem } from "./components/problem";
import { ShowroomTalk } from "./components/showroom-talk";
import { ToolsTour } from "./components/tools/tools-tour";
import { Trust } from "./components/trust";
import { ExampleProvider } from "./example/example-provider";

/**
 * The story of the page, top to bottom: mark up a quote yourself, why quotes are hard to read,
 * the four steps, how a fair price is built, the tools to try, a practice talk with a dealer,
 * why to trust it, questions, and the ask.
 */
export function HomePage() {
  return (
    <ExampleProvider>
      <Hero />
      <Problem />
      <Journey />
      <PriceAnatomy />
      <ToolsTour />
      <MoreTools />
      <ShowroomTalk />
      <Trust />
      <Faq />
      <CtaBand />
    </ExampleProvider>
  );
}
