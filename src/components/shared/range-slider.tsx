import { useId, type ReactNode } from "react";

import { formatRupees } from "@/lib/format";
import { cn } from "@/lib/utils";

type RangeSliderProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onValueChange: (value: number) => void;
  /** Under the slider: what the amount means. */
  hint?: ReactNode;
  tone?: "primary" | "danger";
};

/** An amount in rupees, set by dragging (or with the arrow keys). */
export function RangeSlider({
  label,
  value,
  min,
  max,
  step,
  onValueChange,
  hint,
  tone = "primary",
}: RangeSliderProps) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        <output
          htmlFor={id}
          className={cn("font-extrabold tabular-nums", tone === "danger" && "text-danger")}
        >
          {formatRupees(value)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={formatRupees(value)}
        onChange={(event) => onValueChange(event.currentTarget.valueAsNumber)}
        className={cn(
          "mt-1 h-7 w-full cursor-pointer",
          tone === "danger" ? "accent-danger" : "accent-primary",
        )}
      />
      {hint && <div className="text-xs leading-5 text-muted-foreground">{hint}</div>}
    </div>
  );
}
