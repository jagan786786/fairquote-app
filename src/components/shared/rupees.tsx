import { useCountUp } from "@/hooks/use-count-up";
import { formatLakhRange, formatRupees } from "@/lib/format";

/** An amount that rolls to its new value when the visitor changes something. */
export function Rupees({ value }: { value: number }) {
  return <span className="tabular-nums">{formatRupees(useCountUp(value))}</span>;
}

export function LakhRange({ low, high }: { low: number; high: number }) {
  return <span className="tabular-nums">{formatLakhRange(useCountUp(low), useCountUp(high))}</span>;
}
