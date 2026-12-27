import type { OwnerType } from "./types";

/**
 * The Telangana rules the FairQuote API applies, so the website's worked example and
 * methodology match what the app calculates. Road tax: revelio `backend/migrations/0013`;
 * fees, cess and TCS: 0003; sources and the insurance range: 0017.
 */
export const LAKH = 100_000;

type RoadTaxSlab = { below: number | null; rates: Record<OwnerType, number>; label: string };

const slab = (
  below: number | null,
  label: string,
  first: number,
  second: number,
  company: number,
): RoadTaxSlab => ({
  below,
  label,
  rates: { individual: first, individual_additional: second, company },
});

export const telanganaRules = {
  /** Lifetime road tax on the ex-showroom price: first car, second car, company. */
  roadTaxSlabs: [
    slab(5 * LAKH, "Below ₹5 lakh", 0.13, 0.15, 0.15),
    slab(10 * LAKH, "₹5 to ₹10 lakh", 0.14, 0.16, 0.16),
    slab(20 * LAKH, "₹10 to ₹20 lakh", 0.18, 0.2, 0.2),
    slab(50 * LAKH, "₹20 to ₹50 lakh", 0.2, 0.22, 0.22),
    slab(null, "₹50 lakh and above", 0.21, 0.23, 0.25),
  ],
  /** One-time cess on new cars at first registration, from 1 March 2026. */
  roadSafetyCess: 5_000,
  registration: 600,
  hsrp: 1_100,
  smartCard: 200,
  /** Only when the car is bought on a loan. */
  hypothecation: 1_500,
  /** 1% when the sale value is above ₹10 lakh. */
  tcsRate: 0.01,
  tcsAbove: 10 * LAKH,
  /** Comprehensive cover with zero-dep, as a share of ex-showroom. */
  insuranceLow: 0.035,
  insuranceHigh: 0.055,
  /** Road tax and registration are waived for electric cars registered up to this date. */
  evWaiverUntil: "2026-12-31",
} as const;

export const sources = {
  roadTax: "Telangana G.O.Ms. No. 53, Transport Dept, 13 Aug 2025",
  roadSafetyCess: "Telangana Act No. 8 of 2026, section 3-C",
  registration: "Central Motor Vehicles Rules, rule 81",
  hsrp: "Published estimates; no official price found",
  smartCard: "Central Motor Vehicles Rules, rule 81",
  hypothecation: "Central Motor Vehicles Rules, rule 81",
  tcs: "Income-tax Act, 2025, section 394(1)",
  insurance: "Published estimates for Hyderabad, December 2026",
  addOns: "Optional dealer add-on, not a government charge",
  evWaiver: "Telangana G.O.Ms. No. 41, Transport Dept, 16 Nov 2024",
} as const;

export function roadTaxSlab(exShowroom: number): RoadTaxSlab {
  const { roadTaxSlabs } = telanganaRules;
  return (
    roadTaxSlabs.find((candidate) => candidate.below === null || exShowroom < candidate.below) ??
    roadTaxSlabs[roadTaxSlabs.length - 1]!
  );
}

export const roadTaxRate = (exShowroom: number, ownerType: OwnerType = "individual") =>
  roadTaxSlab(exShowroom).rates[ownerType];
