import { overchargeFor, type FairPrice, type PriceLine } from "@/content";
import { formatLakhRange, formatRupees } from "@/lib/format";

/** The negotiation notes as plain text, to copy or send. */
export function packText(fair: FairPrice, lines: readonly PriceLine[]): string {
  const saving = lines.reduce((sum, line) => sum + overchargeFor(line), 0);
  return [
    `FairQuote example: ${fair.variant.name}`,
    `Fair on-road price: ${formatLakhRange(fair.fairLow, fair.fairHigh)}`,
    `To question: ${formatRupees(saving)}`,
    ...lines.map((line) => `- ${line.label}: ${line.whatToSay ?? line.explanation}`),
  ].join("\n");
}
