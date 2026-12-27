import { createContext, use } from "react";

import type { FairPrice, FairPriceInput, QuoteSummary } from "@/content";

export type Example = {
  input: FairPriceInput;
  update: (change: Partial<FairPriceInput>) => void;
  fair: FairPrice;
  /** The example dealer's quote for this purchase. */
  summary: QuoteSummary;
  /** What the last change did to the fair price; null before the first. */
  lastChange: number | null;
};

export const ExampleContext = createContext<Example | null>(null);

/** The purchase the whole home page is about. */
export function useExample(): Example {
  const example = use(ExampleContext);
  if (!example) throw new Error("useExample needs an ExampleProvider above it");
  return example;
}
