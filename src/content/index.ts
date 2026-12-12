/**
 * Sample data for the website's illustrations: the same demo Thar quote the app ships with,
 * so the numbers on the website match what a visitor sees when they open the app.
 */
import { defaultVariantId } from "./mock-data";
import { calculateFairPrice } from "./pricing";
import type { QuoteCheck } from "./types";

export * from "./types";
export * from "./pricing";
export { chargeBuckets } from "./mock-data";

export function getSampleQuote(): QuoteCheck {
  const fair = calculateFairPrice({ variantId: defaultVariantId });
  return { lines: fair.lines, fair };
}
