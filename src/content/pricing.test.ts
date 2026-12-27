import { describe, expect, it } from "vitest";

import {
  budgetFit,
  calculateFairPrice,
  LAKH,
  overchargeFor,
  rankShowrooms,
  roadTaxRate,
  summarizeQuote,
} from "./index";

describe("the website's worked example", () => {
  it("applies the API's Telangana rules to a Creta SX on a loan", () => {
    // 15,09,400 + 18% road tax 2,71,692 + cess 5,000 + 600 + 1,100 + 200 + TCS 15,094 + 1,500
    const price = calculateFairPrice();
    expect(price.fixedTotal).toBe(1_804_586);
    expect(price.insuranceLow).toBe(52_829);
    expect(price.insuranceHigh).toBe(83_017);
    expect(price.fairLow).toBe(1_857_415);
    expect(price.fairHigh).toBe(1_887_603);
  });

  it("flags insurance above its range and both dealer extras", () => {
    const summary = summarizeQuote(calculateFairPrice().lines);
    expect(summary.flaggedLines.map((line) => line.id)).toEqual([
      "insurance",
      "accessories",
      "handling",
    ]);
    // Insurance 98,100 is 15,083 over the high end; then 13,200 and 8,000.
    expect(summary.overcharge).toBe(36_283);
  });

  it("counts anywhere inside the insurance range as fair", () => {
    const insurance = calculateFairPrice().lines.find((line) => line.id === "insurance")!;
    expect(overchargeFor({ ...insurance, dealerAmount: 83_017 })).toBe(0);
    expect(overchargeFor({ ...insurance, dealerAmount: 83_517 })).toBe(0);
    expect(overchargeFor({ ...insurance, dealerAmount: 83_518 })).toBe(501);
  });

  it("leaves out charges that don't apply: hypothecation for cash, TCS up to ₹10 lakh", () => {
    const ids = (input: Parameters<typeof calculateFairPrice>[0]) =>
      calculateFairPrice(input).lines.map((line) => line.id);
    expect(ids({ payment: "cash" })).not.toContain("hypothecation");
    expect(ids({ variantId: "nexon-creative" })).not.toContain("tcs");
    expect(ids({ variantId: "nexon-creative-plus-s" })).toContain("tcs");
  });
});

describe("roadTaxRate", () => {
  it.each([
    [4.99 * LAKH, 0.13, 0.15, 0.15],
    [5 * LAKH, 0.14, 0.16, 0.16],
    [10 * LAKH, 0.18, 0.2, 0.2],
    [20 * LAKH, 0.2, 0.22, 0.22],
    [50 * LAKH, 0.21, 0.23, 0.25],
  ])("₹%d → first car %d, second %d, company %d", (price, first, second, company) => {
    expect(roadTaxRate(price)).toBe(first);
    expect(roadTaxRate(price, "individual_additional")).toBe(second);
    expect(roadTaxRate(price, "company")).toBe(company);
  });
});

describe("rankShowrooms", () => {
  it("lists the ones in reach, cheapest first, none below the fair price", () => {
    const fair = calculateFairPrice();
    expect(rankShowrooms(fair, 5).map((showroom) => showroom.id)).toEqual(["a", "b"]);
    const all = rankShowrooms(fair, 15);
    expect(all.map((showroom) => showroom.id)).toEqual(["e", "c", "a", "d", "b"]);
    for (const showroom of all) expect(showroom.price).toBeGreaterThanOrEqual(fair.fairLow);
  });
});

describe("budgetFit", () => {
  it("tells the whole range, its low end and neither apart", () => {
    const fair = calculateFairPrice();
    expect(budgetFit(fair, fair.fairHigh)).toBe("fits");
    expect(budgetFit(fair, fair.fairHigh - 1)).toBe("tight");
    expect(budgetFit(fair, fair.fairLow - 1)).toBe("over");
  });
});
