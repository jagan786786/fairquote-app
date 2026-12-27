## FairQuote website

- This repo is the marketing website only: a client-side React app (Vite, react-router). Tools (fair price, quote audit, showrooms) live in the app (revelio `client/`); link to them with `appLinks` from `@/config/site`. The home page has small demos that run on the example purchase only: they never take a visitor's own quote or call the API.
- One component per home-page section in `src/features/home/components`; routes are declared in `src/app.tsx`. Set page titles in `ScrollManager`.
- Every number comes from the example purchase: `useExample()` (`src/features/home/example`), built from `src/content`. Keep `src/content/telangana-rules.ts` in step with `revelio/backend/migrations`; `pricing.test.ts` pins the arithmetic.
- Car prices in `src/content/example-data.ts` are real: change them together with `priceSource` and `priceDate`. The dealer quote and showrooms are invented, so call them examples and never give them a showroom's name.
- Say only what the app does today (revelio `client/src/config/page-guides.ts`), above all about buyers' phone numbers and which states have prices.
- Design tokens and fonts match the app's. Reuse the app's components (`SectionCard`, `PriceSplitBar`, `SegmentedControl`) rather than screenshots.
- Format money with `@/lib/format`.
- Run `npm run check` and `npm run build` before committing.
- npm is the package manager; `package-lock.json` is the only lockfile.
- Commit as `Jagannath Patro <jagannathpatro234@gmail.com>`.
