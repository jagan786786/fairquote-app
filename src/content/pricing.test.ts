import { describe, expect, it } from "vitest";

import {
  calculateFairPrice,
  getSampleQuote,
  LAKH,
  rankShowrooms,
  roadTaxRate,
  summarizeQuote,
} from "./index";

describe("the website's worked example", () => {
  it("matches the FairQuote API for the Thar in Kondapur on a loan", () => {
    // GET /v1/fair-price?variantId=thar-lx-4wd-at&pincode=500084&ownerType=individual&paymentMode=loan
    const price = calculateFairPrice();

    expect(price.fixedTotal).toBe(1_807_900);
    expect(price.insuranceLow).toBe(37_973);
    expect(price.insuranceHigh).toBe(44_073);
    expect(price.fairLow).toBe(1_845_873);
    expect(price.fairHigh).toBe(1_851_973);
  });

  it("finds ₹38,427 above fair on the sample dealer quote", () => {
    const summary = summarizeQuote(getSampleQuote().lines);
    expect(summary.overcharge).toBe(38_427);
    expect(summary.flaggedLines.map((line) => line.id)).toEqual([
      "insurance",
      "accessories",
      "handling",
    ]);
  });

  it("drops hypothecation for a cash purchase", () => {
    const loan = calculateFairPrice({ payment: "loan" });
    const cash = calculateFairPrice({ payment: "cash" });
    expect(loan.fixedTotal - cash.fixedTotal).toBe(1_500);
  });
});

describe("roadTaxRate", () => {
  it.each([
    [9.99 * LAKH, 0.14],
    [10 * LAKH, 0.17],
    [19.99 * LAKH, 0.17],
    [20 * LAKH, 0.18],
  ])("₹%d → %d", (price, rate) => {
    expect(roadTaxRate(price)).toBe(rate);
  });
});

describe("sample showrooms", () => {
  it("are never cheaper than the fair price, which no showroom can legally beat", () => {
    const fair = calculateFairPrice();
    for (const showroom of rankShowrooms()) {
      expect(showroom.effectivePrice).toBeGreaterThanOrEqual(fair.fairLow);
    }
  });
});
