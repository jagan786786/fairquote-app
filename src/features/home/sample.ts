import {
  demoLocation,
  getSampleQuote,
  rankShowrooms,
  samplePincode,
  summarizeQuote,
} from "@/content";

/**
 * One worked example runs through the whole page: a Mahindra Thar quoted by a showroom in
 * Kondapur, Hyderabad. Every number on the page comes from here, so they always agree.
 */
export const sampleQuote = getSampleQuote();
export const sampleFair = sampleQuote.fair;
export const sampleSummary = summarizeQuote(sampleQuote.lines);
export const sampleShowrooms = rankShowrooms(sampleFair.variantId);
export const sampleArea = `${demoLocation.label} (${samplePincode})`;

/** Lines in the quote that have an amount on them (the paper's rows). */
export const quotedLines = sampleQuote.lines.filter((line) => line.dealerAmount > 0);
