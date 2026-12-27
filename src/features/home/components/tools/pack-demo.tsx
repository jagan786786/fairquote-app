import { Check, Copy, Share2 } from "lucide-react";
import { useState } from "react";

import { Rupees } from "@/components/shared/rupees";
import { Button } from "@/components/ui/button";
import { overchargeFor } from "@/content";
import { formatLakhRange, formatRupees } from "@/lib/format";
import { useExample } from "../../example/example-context";
import { packText } from "./pack-text";

/** Pick the charges to raise, then take the notes along. */
export function PackDemo() {
  const { fair, summary } = useExample();
  const [skipped, setSkipped] = useState<readonly string[]>([]);
  // The text that was copied, so the button says "Copied" only while it is still true.
  const [copied, setCopied] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  const chosen = summary.flaggedLines.filter((line) => !skipped.includes(line.id));
  const text = packText(fair, chosen);
  const isCopied = copied === text;

  const toggle = (id: string) =>
    setSkipped((before) =>
      before.includes(id) ? before.filter((other) => other !== id) : [...before, id],
    );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  };

  return (
    <div className="rounded-xl border bg-card p-4 shadow-sm sm:p-5">
      <p className="font-extrabold">{fair.variant.name}</p>
      <dl className="mt-3 grid grid-cols-2 gap-3 border-y py-3">
        <div>
          <dt className="text-xs text-muted-foreground">Your target</dt>
          <dd className="font-extrabold tabular-nums">
            {formatLakhRange(fair.fairLow, fair.fairHigh)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">To question</dt>
          <dd className="font-extrabold text-success">
            <Rupees value={chosen.reduce((sum, line) => sum + overchargeFor(line), 0)} />
          </dd>
        </div>
      </dl>
      <fieldset className="mt-3">
        <legend className="text-sm font-medium">What will you raise?</legend>
        {summary.flaggedLines.map((line) => (
          <label key={line.id} className="mt-2 flex cursor-pointer gap-3 rounded-lg border p-3">
            <input
              type="checkbox"
              checked={!skipped.includes(line.id)}
              onChange={() => toggle(line.id)}
              className="mt-0.5 size-4 shrink-0 accent-primary"
            />
            <span className="text-sm leading-5">
              <span className="font-semibold">
                {line.label}, {formatRupees(overchargeFor(line))}
              </span>
              <span className="mt-0.5 block text-muted-foreground">“{line.whatToSay}”</span>
            </span>
          </label>
        ))}
      </fieldset>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button size="sm" disabled={chosen.length === 0} onClick={() => void copy()}>
          {isCopied ? <Check /> : <Copy />}
          {isCopied ? "Copied" : "Copy the notes"}
        </Button>
        {chosen.length > 0 && (
          <Button asChild size="sm" variant="outline">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(text)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Share2 />
              Send on WhatsApp
            </a>
          </Button>
        )}
      </div>
      <p role="status" className="mt-2 text-xs text-danger empty:hidden">
        {failed && "Your browser didn’t allow copying. Use WhatsApp instead."}
      </p>
    </div>
  );
}
