import { ShieldCheck } from "lucide-react";
import { Link } from "react-router";

import { appLinks, routes, sectionNav, siteConfig } from "@/config/site";
import { Logo } from "./logo";

const appColumn = [
  { href: appLinks.calculator, label: "Fair price" },
  { href: appLinks.quoteChecker, label: "Quote audit" },
  { href: appLinks.compare, label: "Showrooms" },
  { href: appLinks.budget, label: "Cars in my budget" },
  { href: appLinks.negotiationPack, label: "Negotiation pack" },
  { href: appLinks.dealers, label: "For dealers" },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <Logo tone="light" />
          <p className="mt-4 text-sm leading-6 text-white/65">
            Fair new-car prices, showroom by showroom. {siteConfig.state} first.
          </p>
          <p className="mt-4 flex items-center gap-2 text-xs text-white/65">
            <ShieldCheck className="size-4 text-[oklch(0.8_0.11_255)]" aria-hidden />
            Showrooms get your details only when you say so.
          </p>
        </div>
        <nav aria-label="The app">
          <h2 className="text-sm font-bold">The app</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {appColumn.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-white/65 transition-colors hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Learn">
          <h2 className="text-sm font-bold">Learn</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {sectionNav.map((link) => (
              <li key={link.href}>
                <Link to={link.href} className="text-white/65 transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to={routes.methodology}
                className="text-white/65 transition-colors hover:text-white"
              >
                Methodology
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Account">
          <h2 className="text-sm font-bold">Account</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                href={appLinks.signIn}
                className="text-white/65 transition-colors hover:text-white"
              >
                Sign in
              </a>
            </li>
            <li>
              <a
                href={appLinks.signUp}
                className="text-white/65 transition-colors hover:text-white"
              >
                Create a free account
              </a>
            </li>
            <li>
              <a
                href={appLinks.settings}
                className="text-white/65 transition-colors hover:text-white"
              >
                Settings
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-5 text-xs leading-5 text-white/55">
          © {new Date().getFullYear()} {siteConfig.name}. Prices here are estimates for{" "}
          {siteConfig.state}; the dealer quote and showrooms are examples. Always confirm the final
          proforma with your dealer.
        </p>
      </div>
    </footer>
  );
}
