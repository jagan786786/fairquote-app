const appUrl = (process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000").replace(/\/+$/, "");

export const siteConfig = {
  name: "FairQuote",
  tagline: "Buy your next car at a fair price",
  description:
    "FairQuote checks a dealer's new-car quote line by line: what you must pay by law, what you can negotiate, and what you can refuse. Showroom-level prices for Hyderabad.",
  region: "Hyderabad",
  state: "Telangana",
  appUrl,
} as const;

/** The app's screens. The website only links into them; it never renders tools itself. */
export const appLinks = {
  home: appUrl,
  calculator: `${appUrl}/calculator`,
  quoteChecker: `${appUrl}/quote-checker`,
  compare: `${appUrl}/compare`,
  negotiationPack: `${appUrl}/negotiation-pack`,
} as const;

export const routes = {
  home: "/",
  methodology: "/methodology",
} as const;

/** In-page sections of the home page, linked from the header. */
export const sectionNav = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#faq", label: "FAQ" },
  { href: routes.methodology, label: "Methodology" },
] as const;
