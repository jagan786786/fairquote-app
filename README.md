<div align="center">

# FairQuote website

**The product website for FairQuote: what it is, how a fair price is worked out, and the way
into the app.**

![FairQuote website home page](docs/home.png)

</div>

FairQuote helps new-car buyers in India check a dealer's on-road quote line by line: what they
must pay by law, what they can shop around for, and what they can refuse, with showroom-level
prices that city-level price sites don't show.

FairQuote is split into three parts:

| Repo                         | What it is                                                               |
| ---------------------------- | ------------------------------------------------------------------------ |
| **fairquote-app** (this one) | The public website: what FairQuote does, how prices are built, FAQ       |
| **revelio** `client/`        | The app: dashboard, fair price, quote audit, showrooms, negotiation pack |
| **revelio** `backend/`       | The API: fair on-road price engine with versioned state tax rules        |

The website explains, lets visitors try the ideas on an example car, and links; it never takes
a visitor’s own quote or calls the API. Every "Price your car", "Sign in" and
tool link goes to the app at `VITE_APP_URL`.

## Stack

React 19, TypeScript, Vite 8, react-router 7, Tailwind CSS v4. A client-side single-page app:
no server, so it hosts anywhere that serves static files. The methodology page is a separate
chunk, loaded when it's opened; the home page and the framework ship in the first load
(about 125 kB gzipped in all).

## Pages

| Route          | What a visitor does                                                                                                                                                            |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/`            | Marks up a dealer's quote with a red pen, changes the car, buyer and payment and sees the fair price follow, tries four tools, practises the talk with a dealer, reads the FAQ |
| `/methodology` | Reads the formula and every must-pay charge with its source, and drags a price through Telangana's road tax slabs                                                              |

One example purchase runs through the home page (`ExampleProvider`): a Hyundai Creta SX, a first
car on a loan in Hyderabad. The visitor can change it and every section follows. The rules are
the ones the FairQuote API applies (`revelio/backend/migrations/0003`, `0013`, `0017`); a test
pins the arithmetic (₹18,04,586 must pay, ₹36,283 above fair on the example quote). Car prices
are real and dated in `src/content/example-data.ts`; the dealer's quote and the showrooms are
made up and labelled as examples.

## Design

The same design system as the app, so the two read as one product: navy ink, number-plate
blue for actions, green / amber / red for must pay / shop around / refuse, Archivo for type.
`SectionCard`, `PriceSplitBar` and `SegmentedControl` are the app's own components. Motion is
off for visitors who ask their device for less of it. Tokens are in `src/index.css`; keep them in step with the app.

## Getting started

Requires Node 22 (see `.nvmrc`).

```sh
npm install
cp .env.example .env.local   # optional: where the app runs (default http://localhost:3000)
npm run dev -- --port 3001   # the app usually has port 3000
```

| Variable       | Default                 | Used for                                |
| -------------- | ----------------------- | --------------------------------------- |
| `VITE_APP_URL` | `http://localhost:3000` | Every link into the app (read at build) |

Set the app's `NEXT_PUBLIC_SITE_URL` to this website's URL so the app's sidebar and sign-out
link back here.

## Scripts

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Development server                            |
| `npm run build`   | Typecheck, then a production build to `dist/` |
| `npm run preview` | Serve the production build locally            |
| `npm run check`   | Typecheck, lint, format check and tests       |
| `npm run test`    | Vitest + Testing Library                      |

## Structure

```
src/
├── main.tsx, app.tsx    # Entry, router (/, /methodology, 404), header and footer
├── features/
│   ├── home/            # example/ (the example purchase), one component per section, tools/ demos
│   ├── methodology/
│   └── not-found/
├── components/
│   ├── layout/          # Header (with phone menu), footer, logo, scroll and title manager
│   ├── shared/          # SectionHeading, SectionCard, PriceSplitBar, RangeSlider, SegmentedControl
│   └── ui/              # Button, badge
├── content/             # Example cars, quote and showrooms; Telangana rules; pricing
├── config/site.ts       # Name, region, VITE_APP_URL and the app's deep links
├── hooks/               # useCountUp (rolling amounts), useActiveSection (header highlight)
└── lib/                 # cn(), rupee and lakh formatting, the price split
```

## Deployment

`npm run build` writes static files to `dist/`. Every route must fall back to `index.html` for
the router: `public/_redirects` does this on Netlify and `vercel.json` on Vercel. Set
`VITE_APP_URL` to the app's URL in the host's build settings: on Vercel, Netlify and Cloudflare
Pages the build stops without it, because every link would go to localhost.

Search engines render client-side pages, but link previews (WhatsApp, LinkedIn) only read the
meta tags in `index.html`, which describe the home page.

## CI

[GitHub Actions](.github/workflows/ci.yml) runs typecheck, lint, format check, tests and a
production build on every push to `main` and every pull request.
