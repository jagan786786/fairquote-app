import { ChargeKinds } from "./components/charge-kinds";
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
    </div>
  );
}
