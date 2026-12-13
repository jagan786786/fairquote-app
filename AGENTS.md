## FairQuote website

- This repo is the marketing website only: a client-side React app (Vite, react-router). Tools (fair price, quote audit, showrooms) live in the app (revelio `client/`); link to them with `appLinks` from `@/config/site`, never rebuild them here.
- One component per home-page section in `src/features/home/components`; routes are declared in `src/app.tsx`. Set page titles in `ScrollManager`.
- Every number comes from the worked example in `src/features/home/sample.ts`, built from `src/content`. Keep `src/content/telangana-rules.ts` in step with `revelio/backend/migrations`; `pricing.test.ts` pins the API's answer.
- Design tokens and fonts match the app's. Reuse the app's components (`StatTile`, `SectionCard`, `PriceSplitBar`) for illustrations rather than screenshots.
- Format money with `@/lib/format`.
- Run `npm run check` and `npm run build` before committing.
- npm is the package manager; `package-lock.json` is the only lockfile.
- Commit as `Jagannath Patro <jagannathpatro234@gmail.com>`.
