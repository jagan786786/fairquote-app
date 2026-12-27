import {
  ArrowUpRight,
  CalendarClock,
  Calculator,
  FolderHeart,
  Heart,
  MessagesSquare,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

import { appLinks } from "@/config/site";

const more: { icon: LucideIcon; title: string; body: string; href: string }[] = [
  {
    icon: MessagesSquare,
    title: "Private offers",
    body: "Ask up to five showrooms for their best price without saying who you are.",
    href: appLinks.quoteRequests,
  },
  {
    icon: CalendarClock,
    title: "Test drives",
    body: "Pick a free time at a showroom near you. Move it or cancel it yourself.",
    href: appLinks.testDrives,
  },
  {
    icon: FolderHeart,
    title: "Saved quotes",
    body: "Keep every version of every quote, and compare up to four side by side.",
    href: appLinks.savedQuotes,
  },
  {
    icon: Heart,
    title: "Shortlist",
    body: "Follow the cars you like, with an alert when a showroom near you quotes less.",
    href: appLinks.shortlist,
  },
  {
    icon: Calculator,
    title: "Loan and running cost",
    body: "The monthly payment, and what the car costs you over five years.",
    href: appLinks.costs,
  },
  {
    icon: TrendingUp,
    title: "Price trends",
    body: "How quotes move month by month, shown only once enough dealers are behind the figure.",
    href: appLinks.market,
  },
];

export function MoreTools() {
  return (
    <section aria-labelledby="more-title" className="bg-ink pb-20 text-white sm:pb-24">
      <div className="container-page">
        <h2 id="more-title" className="border-t border-white/15 pt-8 text-xl font-bold">
          Also in the app
        </h2>
        <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {more.map(({ icon: Icon, title, body, href }) => (
            <li key={title}>
              <a
                href={href}
                className="group -mx-3 flex gap-3 rounded-lg p-3 transition-colors hover:bg-white/10 focus-visible:outline-white"
              >
                <Icon className="mt-0.5 size-5 shrink-0 text-[oklch(0.8_0.11_255)]" aria-hidden />
                <span>
                  <span className="flex items-center gap-1 font-semibold">
                    {title}
                    <ArrowUpRight
                      className="size-4 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                      aria-hidden
                    />
                  </span>
                  <span className="mt-1 block text-sm leading-6 text-white/75">{body}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
