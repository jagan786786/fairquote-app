/**
 * What the website's worked example is made of. The cars and their ex-showroom prices are real
 * (revelio `backend/data/pilot-hyderabad/prices.csv`). The dealer's quote and the showrooms are
 * made up to show how the app works, so they carry no showroom's name.
 */
import type { CarVariant, ChargeBucketInfo, ExampleShowroom } from "./types";

export const cars: CarVariant[] = [
  { id: "nexon-smart", name: "Tata Nexon Smart", exShowroom: 7_44_990 },
  { id: "nexon-creative", name: "Tata Nexon Creative", exShowroom: 9_99_990 },
  { id: "nexon-creative-plus-s", name: "Tata Nexon Creative+ S", exShowroom: 10_51_990 },
  { id: "creta-sx", name: "Hyundai Creta SX", exShowroom: 15_09_400 },
  { id: "creta-king-at", name: "Hyundai Creta King AT", exShowroom: 19_83_300 },
];

export const defaultVariantId = "creta-sx";

/** Where and when the ex-showroom prices were read. Change both when the prices change. */
export const priceSource = "ZigWheels, Hyderabad, read 24 Dec 2026";
export const priceDate = "24 December 2026";

/** What the example dealer adds: insurance above the usual range, and two extras. */
export const dealerExtras = { insuranceRate: 0.065, accessories: 13_200, handling: 8_000 } as const;

export const exampleShowrooms: ExampleShowroom[] = [
  {
    id: "a",
    name: "Showroom A",
    distanceKm: 2.4,
    aboveFair: 24_000,
    confidence: "verified",
    note: "Insurance on the high side",
  },
  {
    id: "b",
    name: "Showroom B",
    distanceKm: 4.8,
    aboveFair: 52_000,
    confidence: "verified",
    note: "Bundles an accessory pack",
  },
  {
    id: "c",
    name: "Showroom C",
    distanceKm: 7.1,
    aboveFair: 14_500,
    confidence: "estimated",
    note: "No handling charge",
  },
  {
    id: "d",
    name: "Showroom D",
    distanceKm: 9.6,
    aboveFair: 36_000,
    confidence: "verified",
    note: "Adds a handling charge",
  },
  {
    id: "e",
    name: "Showroom E",
    distanceKm: 14.2,
    aboveFair: 6_000,
    confidence: "verified",
    note: "Nothing extra on the quote",
  },
];

export const chargeBuckets: Record<ChargeBucketInfo["id"], ChargeBucketInfo> = {
  fixed: {
    id: "fixed",
    title: "Must pay",
    description: "Set by law or the manufacturer. Every showroom must charge the same.",
    youDo: "Check them, don’t negotiate them.",
  },
  range: {
    id: "range",
    title: "Shop around",
    description: "A market price. Insurers charge different amounts for the same cover.",
    youDo: "Get a second quote for the same cover.",
  },
  optional: {
    id: "optional",
    title: "You can refuse",
    description: "Dealer extras. None of them are needed to register the car.",
    youDo: "Keep only what you chose. Ask to remove the rest.",
  },
};
