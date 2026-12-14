/**
 * Sample data for the website's illustrations: the same demo quote, cars and showrooms the
 * app ships with (copied from revelio `client/src/services/fairquote`), so the numbers a
 * visitor reads here match what they see when they open the app.
 */
import { defaultVariantId, showrooms } from "./mock-data";
import { calculateFairPrice, findVariant } from "./pricing";
import type { QuoteCheck, Showroom } from "./types";

export * from "./types";
export * from "./pricing";
export * from "./telangana-rules";
export { chargeBuckets, demoLocation, samplePincode, defaultVariantId } from "./mock-data";

/** The sample Thar quote from a Kondapur showroom, with its fair price. */
export function getSampleQuote(): QuoteCheck {
  const fair = calculateFairPrice({ variantId: defaultVariantId });
  return { lines: fair.lines, fair };
}

/** Sample showrooms within `radiusKm`, priced for the chosen variant, cheapest first. */
export function rankShowrooms(variantId: string = defaultVariantId, radiusKm = 20): Showroom[] {
  // Each sample showroom keeps its markup over the Thar's fair price and applies it to the
  // chosen car, scaled to the car's price, so no showroom ever lands below the fair price.
  const baseVariant = defaultVariantId;
  const baseFair = calculateFairPrice({ variantId: baseVariant }).fairLow;
  const fair = calculateFairPrice({ variantId }).fairLow;
  const scale = findVariant(variantId).exShowroom / findVariant(baseVariant).exShowroom;
  return showrooms
    .filter((showroom) => showroom.distanceKm <= radiusKm)
    .map((showroom) => ({
      ...showroom,
      effectivePrice: fair + Math.round(Math.max(showroom.effectivePrice - baseFair, 0) * scale),
    }))
    .sort((left, right) => left.effectivePrice - right.effectivePrice);
}
