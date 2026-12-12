<div align="center">

# FairQuote website

**The product website for FairQuote: what it is, how it works, and the way into the app.**

![FairQuote website home page](docs/home.png)

</div>

FairQuote helps new-car buyers in India check a dealer's on-road quote line by line: what they
must pay by law, what they can negotiate, and what they can refuse, with showroom-level prices
that aggregators don't show.

FairQuote is split into three repos:

| Repo                         | What it is                                                               |
| ---------------------------- | ------------------------------------------------------------------------ |
| **fairquote-app** (this one) | The public website: landing page, FAQ, methodology                       |
| **revelio** `client/`        | The app: dashboard, fair price, quote audit, showrooms, negotiation pack |
| **revelio** `backend/`       | The API: fair on-road price engine with versioned state tax rules        |

The website never renders the tools itself. Every "Open the app", feature card and call to
action links into the app at `NEXT_PUBLIC_APP_URL`.

## Pages

| Route          | Content                                                                                                          |
| -------------- | ---------------------------------------------------------------------------------------------------------------- |
| `/`            | Hero with the marked-up proforma, the problem, three charge buckets, how it works, features, FAQ, call to action |
| `/methodology` | The three buckets and their sources, what the labels mean, a source guide                                        |

## Getting started

Requires Node 22 (see `.nvmrc`).

```sh
npm install
cp .env.example .env.local   # optional: where the app runs (default http://localhost:3000)
npm run dev -- -p 3001       # the app usually has port 3000
```

| Variable              | Default                 | Used for                             |
| --------------------- | ----------------------- | ------------------------------------ |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` | Every link into the app (build time) |

Set the app's `NEXT_PUBLIC_SITE_URL` to this website's URL so the app's sidebar links back here.

## Scripts

| Command          | What it does                            |
| ---------------- | --------------------------------------- |
| `npm run dev`    | Development server                      |
| `npm run build`  | Production build (every page is static) |
| `npm run check`  | Typecheck, lint, format check and tests |
| `npm run test`   | Vitest + Testing Library                |
| `npm run format` | Prettier                                |

## Structure

```
src/
├── app/                 # Routes: layout (header, footer), /, /methodology, robots
├── features/
│   ├── home/            # Hero, proforma sheet, problem, buckets, how it works, features, FAQ, CTA
│   └── methodology/
├── components/          # layout (header, footer, logo), shared pen marks, ui primitives
├── content/             # The demo Thar quote used by the illustrations (same as the app's)
├── config/site.ts       # Name, region, NEXT_PUBLIC_APP_URL and the app's deep links
└── lib/                 # cn(), rupee and lakh formatting
```

## Design

The same design system as the app, so the two read as one product: the **marked-up proforma**
look (paper, ink, a red pen for overcharges, a highlighter for fair amounts, a green stamp for
verified prices, number-plate blue for actions), Archivo for type and Kalam for pen notes. Tokens
are in `src/app/globals.css` and the self-hosted font subsets in `public/fonts`. Keep them in
step with the app when either changes.

## Deployment

Fully static. On Vercel, import the repo and set `NEXT_PUBLIC_APP_URL` to the app's URL; any
other Node host works with `npm ci && npm run build && npm start`.

## CI

[GitHub Actions](.github/workflows/ci.yml) runs typecheck, lint, format check, tests and a
production build on every push to `main` and every pull request.
