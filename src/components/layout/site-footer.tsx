import Link from "next/link";

import { appLinks, routes, siteConfig } from "@/config/site";
import { Logo } from "./logo";

const columns = [
  {
    title: "Product",
    links: [
      { href: appLinks.calculator, label: "Fair price calculator", external: true },
      { href: appLinks.quoteChecker, label: "Quote audit", external: true },
      { href: appLinks.compare, label: "Compare showrooms", external: true },
      { href: appLinks.negotiationPack, label: "Negotiation pack", external: true },
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "/#how-it-works", label: "How it works", external: false },
      { href: routes.methodology, label: "How we calculate", external: false },
      { href: "/#faq", label: "FAQ", external: false },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/10 bg-card">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-[1.5fr_1fr_1fr]">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            Fair new-car prices, showroom by showroom. Built in {siteConfig.region}.
          </p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-sm font-bold">{column.title}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {column.links.map((link) => (
                <li key={link.href}>
                  {link.external ? (
                    <a href={link.href} className="text-muted-foreground hover:text-foreground">
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.href} className="text-muted-foreground hover:text-foreground">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-ink/10">
        <p className="container-page py-5 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.name}. Prices are estimates for{" "}
          {siteConfig.region}, {siteConfig.state}; always confirm the final proforma with your
          dealer.
        </p>
      </div>
    </footer>
  );
}
