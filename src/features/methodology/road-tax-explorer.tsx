import { useState } from "react";

import { RangeSlider } from "@/components/shared/range-slider";
import { roadTaxSlab, telanganaRules, type OwnerType } from "@/content";
import { formatRupees } from "@/lib/format";
import { cn } from "@/lib/utils";

const buyers: { id: OwnerType; label: string }[] = [
  { id: "individual", label: "First car" },
  { id: "individual_additional", label: "Second car" },
  { id: "company", label: "Company" },
];

const pct = (rate: number) => `${String(Math.round(rate * 100))}%`;

/** Every road tax slab, with the one a chosen price falls in picked out. */
export function RoadTaxExplorer({ initialPrice }: { initialPrice: number }) {
  const [price, setPrice] = useState(initialPrice);
  const current = roadTaxSlab(price);

  return (
    <>
      <RangeSlider
        label="Ex-showroom price"
        value={price}
        min={3_00_000}
        max={60_00_000}
        step={100}
        onValueChange={setPrice}
      />
      <div className="overflow-x-auto">
        <table className="mt-3 w-full text-sm">
          <thead>
            <tr className="border-b text-xs text-muted-foreground">
              <th scope="col" className="py-2 pl-2 pr-2 text-left font-medium">
                Price
              </th>
              {buyers.map((buyer) => (
                <th key={buyer.id} scope="col" className="px-1 py-2 text-right font-medium">
                  {buyer.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {telanganaRules.roadTaxSlabs.map((slab) => (
              <tr
                key={slab.label}
                className={cn(
                  "border-b transition-colors",
                  slab.label === current.label && "bg-accent font-semibold text-primary",
                )}
              >
                <th scope="row" className="py-2.5 pl-2 pr-2 text-left font-[inherit]">
                  {slab.label}
                </th>
                {buyers.map((buyer) => (
                  <td key={buyer.id} className="px-2 py-2.5 text-right tabular-nums">
                    {pct(slab.rates[buyer.id])}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="font-extrabold">
              <th scope="row" className="py-2.5 pl-2 pr-2 text-left">
                Road tax
              </th>
              {buyers.map((buyer) => (
                <td key={buyer.id} className="px-1 py-2.5 text-right tabular-nums sm:px-2">
                  {formatRupees(Math.round(price * current.rates[buyer.id]))}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
