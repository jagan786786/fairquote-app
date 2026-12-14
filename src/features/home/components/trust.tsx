import { BadgeCheck, BookOpenCheck, Calculator, Gauge, Lock, type LucideIcon } from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { toneChip, type Tone } from "@/components/shared/stat-tile";
import { cn } from "@/lib/utils";

const labels: { icon: LucideIcon; tone: Tone; name: string; body: string }[] = [
  {
    icon: BadgeCheck,
    tone: "success",
    name: "Verified",
    body: "A real proforma from that showroom, with the date it was issued.",
  },
  {
    icon: Gauge,
    tone: "warning",
    name: "Estimated",
    body: "Worked out from recent dealer patterns nearby. Never shown as a confirmed quote.",
  },
  {
    icon: Calculator,
    tone: "primary",
    name: "Calculated",
    body: "Computed from the car, your pincode’s RTO, your payment mode and the state’s rules.",
  },
];

const promises: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: BookOpenCheck,
    title: "Sources on every line",
    body: "Manufacturer price lists, the Telangana transport department and the Income-tax Act. Each line in the app names where its number comes from.",
  },
  {
    icon: Lock,
    title: "Your details stay yours",
    body: "Sign up with Google or your email; we never ask for your phone number, and never sell or pass your details to showrooms.",
  },
];

export function Trust() {
  return (
    <section aria-labelledby="trust-title" className="py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading
          id="trust-title"
          eyebrow="Why you can rely on it"
          title="Every price says where it came from"
          description="A price is only useful if you know how sure it is. FairQuote labels every number with one of three tags."
          align="center"
        />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {labels.map(({ icon: Icon, tone, name, body }) => (
            <li key={name} className="rounded-xl border bg-card p-6 text-center shadow-sm">
              <span
                className={cn(
                  "mx-auto flex size-12 items-center justify-center rounded-full",
                  toneChip[tone],
                )}
              >
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-4 font-bold">{name}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {promises.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex gap-4 rounded-xl border bg-card p-6 shadow-sm">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-ink text-white">
                <Icon className="size-5" aria-hidden />
              </span>
              <div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
