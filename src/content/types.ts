export type CarVariant = { id: string; name: string; exShowroom: number };

/**
 * How a charge behaves at the showroom:
 * - `fixed`    set by law or the manufacturer — same everywhere
 * - `range`    a market price (insurance) — shop around
 * - `optional` a dealer add-on — you can refuse it
 */
export type ChargeBucket = "fixed" | "range" | "optional";

/** Who the car is registered to: road tax differs for each (the API's owner types). */
export type OwnerType = "individual" | "individual_additional" | "company";

export type PaymentMode = "cash" | "loan";

export type PriceLine = {
  id: string;
  label: string;
  dealerAmount: number;
  fairAmount: number;
  /** The high end, for a charge whose fair price is a range. */
  fairHigh?: number;
  bucket: ChargeBucket;
  source: string;
  explanation: string;
  whatToSay?: string;
};

export type FairPriceInput = {
  variantId: string;
  ownerType: OwnerType;
  payment: PaymentMode;
};

export type FairPrice = FairPriceInput & {
  variant: CarVariant;
  fixedTotal: number;
  fairLow: number;
  fairHigh: number;
  insuranceLow: number;
  insuranceHigh: number;
  /** Every charge on the example dealer's quote for this purchase, with its fair amount. */
  lines: PriceLine[];
};

export type QuoteSummary = {
  dealerTotal: number;
  /** Sum of every amount above the fair figure, line by line. */
  overcharge: number;
  flaggedLines: PriceLine[];
};

export type ExampleShowroom = {
  id: string;
  name: string;
  distanceKm: number;
  /** Rupees above the low end of the fair price. */
  aboveFair: number;
  confidence: "verified" | "estimated";
  note: string;
};

export type RankedShowroom = ExampleShowroom & { price: number };

export type ChargeBucketInfo = {
  id: ChargeBucket;
  title: string;
  description: string;
  youDo: string;
};
