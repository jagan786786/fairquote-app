const appUrl = (import.meta.env.VITE_APP_URL || "http://localhost:3000").replace(/\/+$/, "");

export const siteConfig = {
  name: "FairQuote",
  tagline: "Buy your next car at a fair price",
  description:
    "FairQuote checks a dealer's new-car quote line by line: what you must pay by law, what you can shop around for, and what you can refuse. Starting in Telangana.",
  /** The state whose tax rules are in; the app can be set to the others already. */
  state: "Telangana",
  nextStates: [
    "Andhra Pradesh",
    "Delhi",
    "Gujarat",
    "Karnataka",
    "Kerala",
    "Maharashtra",
    "Odisha",
    "Tamil Nadu",
    "Uttar Pradesh",
  ],
  appUrl,
} as const;

/** The app's screens. The website explains and links into them; it never runs the tools. */
export const appLinks = {
  home: appUrl,
  calculator: `${appUrl}/calculator`,
  quoteChecker: `${appUrl}/quote-checker`,
  compare: `${appUrl}/compare`,
  negotiationPack: `${appUrl}/negotiation-pack`,
  budget: `${appUrl}/budget`,
  quoteRequests: `${appUrl}/quote-requests`,
  testDrives: `${appUrl}/test-drives`,
  savedQuotes: `${appUrl}/saved-quotes`,
  shortlist: `${appUrl}/wishlist`,
  costs: `${appUrl}/costs`,
  market: `${appUrl}/market`,
  dealers: `${appUrl}/dealer`,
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
  { id: "how-it-works", href: "/#how-it-works", label: "How it works" },
  { id: "fair-price", href: "/#fair-price", label: "Fair price explained" },
  { id: "tools", href: "/#tools", label: "Try the tools" },
  { id: "faq", href: "/#faq", label: "FAQ" },
] as const;
