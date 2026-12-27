import { useMemo, useState, type ReactNode } from "react";

import { calculateFairPrice, defaultFairPriceInput, summarizeQuote } from "@/content";
import { ExampleContext, type Example } from "./example-context";

/**
 * One example purchase runs through the home page. The visitor can change its car, buyer and
 * payment, and every section below follows, so the numbers always agree with each other.
 */
export function ExampleProvider({ children }: { children: ReactNode }) {
  const [{ input, lastChange }, setState] = useState<Pick<Example, "input" | "lastChange">>({
    input: defaultFairPriceInput,
    lastChange: null,
  });

  const example = useMemo<Example>(() => {
    const fair = calculateFairPrice(input);
    return {
      input,
      lastChange,
      fair,
      summary: summarizeQuote(fair.lines),
      update: (change) => {
        const next = { ...input, ...change };
        setState({ input: next, lastChange: calculateFairPrice(next).fairLow - fair.fairLow });
      },
    };
  }, [input, lastChange]);

  return <ExampleContext value={example}>{children}</ExampleContext>;
}
