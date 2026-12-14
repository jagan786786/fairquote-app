const appUrl = (import.meta.env.VITE_APP_URL || "http://localhost:3000").replace(/\/+$/, "");

export const siteConfig = {
  name: "FairQuote",
  tagline: "Buy your next car at a fair price",
  description:
    "FairQuote checks a dealer's new-car quote line by line: what you must pay by law, what you can shop around for, and what you can refuse. Showroom-level prices for Hyderabad.",
  region: "Hyderabad",
  state: "Telangana",
  appUrl,
} as const;

/** The app's screens. The website explains and links into them; it never runs the tools. */
export const appLinks = {
  home: appUrl,
  calculator: `${appUrl}/calculator`,
  quoteChecker: `${appUrl}/quote-checker`,
  compare: `${appUrl}/compare`,
  negotiationPack: `${appUrl}/negotiation-pack`,
  settings: `${appUrl}/settings`,
  /** The app's own sign-in pages (Clerk). Sign-in happens there, on the app's domain. */
  signIn: `${appUrl}/sign-in`,
  signUp: `${appUrl}/sign-up`,
} as const;

export const routes = {
  home: "/",
  methodology: "/methodology",
} as const;

/** Sections of the home page, linked from the header and footer. */
export const sectionNav = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#fair-price", label: "Fair price explained" },
  { href: "/#tools", label: "The app" },
  { href: "/#faq", label: "FAQ" },
] as const;
