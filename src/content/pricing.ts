import {
  cars,
  dealerExtras,
  defaultVariantId,
  exampleShowrooms,
  priceSource,
} from "./example-data";
import { roadTaxRate, sources, telanganaRules as rules } from "./telangana-rules";
import type {
  CarVariant,
  ChargeBucket,
  FairPrice,
  FairPriceInput,
  PriceLine,
  QuoteSummary,
  RankedShowroom,
} from "./types";

export const defaultFairPriceInput: FairPriceInput = {
  variantId: defaultVariantId,
  ownerType: "individual",
  payment: "loan",
};

export function findVariant(variantId: string): CarVariant {
  return cars.find((car) => car.id === variantId) ?? cars[0]!;
}

/** A charge every showroom must bill the same, so the dealer's amount is the fair one. */
const fixedLine = (
  id: string,
  label: string,
  amount: number,
  source: string,
  explanation: string,
): PriceLine => ({
  id,
  label,
  dealerAmount: amount,
  fairAmount: amount,
  bucket: "fixed",
  source,
  explanation,
});

function fixedLines({ exShowroom }: CarVariant, input: FairPriceInput): PriceLine[] {
  const rate = roadTaxRate(exShowroom, input.ownerType);
  const lines = [
    fixedLine(
      "ex-showroom",
      "Ex-showroom price",
      exShowroom,
      priceSource,
      "The manufacturer’s price, before tax, registration and insurance.",
    ),
    fixedLine(
      "road-tax",
      `Road tax (${String(Math.round(rate * 100))}%)`,
      Math.round(exShowroom * rate),
      sources.roadTax,
      "Paid once, for the car’s lifetime. The state sets the rate by the car’s price and by who is buying.",
    ),
    fixedLine(
      "road-safety-cess",
      "Road safety cess",
      rules.roadSafetyCess,
      sources.roadSafetyCess,
      "A one-time state cess when a new car is first registered.",
    ),
    fixedLine(
      "registration",
      "Registration fee",
      rules.registration,
      sources.registration,
      "The RTO’s fee to register a new car. Ask for the receipt.",
    ),
    fixedLine(
      "hsrp",
      "Number plates (HSRP)",
      rules.hsrp,
      sources.hsrp,
      "The high-security plates every new car must have. We’re still confirming this amount.",
    ),
    fixedLine(
      "smart-card",
      "RC smart card",
      rules.smartCard,
      sources.smartCard,
      "Your registration certificate, printed as a card.",
    ),
    fixedLine(
      "tcs",
      "TCS (1%)",
      exShowroom > rules.tcsAbove ? Math.round(exShowroom * rules.tcsRate) : 0,
      sources.tcs,
      "Tax the dealer collects on cars above ₹10 lakh. You can claim it in your income-tax return.",
    ),
    fixedLine(
      "hypothecation",
      "Hypothecation",
      input.payment === "loan" ? rules.hypothecation : 0,
      sources.hypothecation,
      "Records the lender on your registration certificate. Only when you take a loan.",
    ),
  ];
  // A charge that doesn't apply to this purchase isn't on the quote.
  return lines.filter((line) => line.fairAmount > 0);
}

export function calculateFairPrice(input: Partial<FairPriceInput> = {}): FairPrice {
  const resolved = { ...defaultFairPriceInput, ...input };
  const variant = findVariant(resolved.variantId);
  const fixed = fixedLines(variant, resolved);
  const fixedTotal = fixed.reduce((sum, line) => sum + line.fairAmount, 0);
  const insuranceLow = Math.round(variant.exShowroom * rules.insuranceLow);
  const insuranceHigh = Math.round(variant.exShowroom * rules.insuranceHigh);

  return {
    ...resolved,
    variant,
    fixedTotal,
    fairLow: fixedTotal + insuranceLow,
    fairHigh: fixedTotal + insuranceHigh,
    insuranceLow,
    insuranceHigh,
    lines: [
      ...fixed,
      {
        id: "insurance",
        label: "Insurance (zero-dep)",
        dealerAmount: Math.round((variant.exShowroom * dealerExtras.insuranceRate) / 100) * 100,
        fairAmount: insuranceLow,
        fairHigh: insuranceHigh,
        bucket: "range",
        source: sources.insurance,
        explanation:
          "You can buy the same cover from any insurer. Anywhere in the range is fair; only what is above it is too much.",
        whatToSay:
          "I’m comparing the same zero-depreciation cover outside. Please remove insurance from this quote.",
      },
      {
        id: "accessories",
        label: "Accessories package",
        dealerAmount: dealerExtras.accessories,
        fairAmount: 0,
        bucket: "optional",
        source: sources.addOns,
        explanation: "Ask for an itemised list and keep only what you chose.",
        whatToSay: "I only want the items I selected. Please remove the bundled accessories.",
      },
      {
        id: "handling",
        label: "Handling / logistics",
        dealerAmount: dealerExtras.handling,
        fairAmount: 0,
        bucket: "optional",
        source: sources.addOns,
        explanation: "Not a government fee. Ask for it to be removed.",
        whatToSay: "Please remove this handling charge; it is not a statutory registration fee.",
      },
    ],
  };
}

/** Tolerance below which a difference is treated as rounding, not an overcharge. */
const OVERCHARGE_TOLERANCE = 500;

/** The API's rule: anywhere in a range is fair, and only what is over its high end counts. */
export function overchargeFor(line: PriceLine): number {
  const difference = line.dealerAmount - (line.fairHigh ?? line.fairAmount);
  return difference > OVERCHARGE_TOLERANCE ? difference : 0;
}

export function summarizeQuote(lines: PriceLine[]): QuoteSummary {
  const flaggedLines = lines.filter((line) => overchargeFor(line) > 0);
  return {
    dealerTotal: lines.reduce((sum, line) => sum + line.dealerAmount, 0),
    overcharge: flaggedLines.reduce((sum, line) => sum + overchargeFor(line), 0),
    flaggedLines,
  };
}

const BUCKET_ORDER: ChargeBucket[] = ["fixed", "range", "optional"];

/** Lines grouped by bucket in display order; empty buckets are dropped. */
export function groupByBucket(lines: PriceLine[]) {
  return BUCKET_ORDER.map((bucket) => ({
    bucket,
    lines: lines.filter((line) => line.bucket === bucket),
  })).filter((group) => group.lines.length > 0);
}

/** The example showrooms within `radiusKm`, priced for this purchase, cheapest first. */
export function rankShowrooms(fair: FairPrice, radiusKm: number): RankedShowroom[] {
  return exampleShowrooms
    .filter((showroom) => showroom.distanceKm <= radiusKm)
    .map((showroom) => ({ ...showroom, price: fair.fairLow + showroom.aboveFair }))
    .sort((left, right) => left.price - right.price);
}

export type BudgetFit = "fits" | "tight" | "over";

/** Whether a budget covers all of a car's fair range, only its low end, or neither. */
export function budgetFit(fair: FairPrice, budget: number): BudgetFit {
  if (budget >= fair.fairHigh) return "fits";
  return budget >= fair.fairLow ? "tight" : "over";
}
