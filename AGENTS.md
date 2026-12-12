## FairQuote website

- This repo is the marketing website only. Tools (calculator, quote audit, showrooms) live in the app (revelio `client/`); link to them with `appLinks` from `@/config/site`, never rebuild them here.
- `src/app/<route>/page.tsx` stays thin and renders a page from `src/features/<feature>/`.
- Design tokens and fonts match the app's. Change both repos together.
- Format money with `@/lib/format`. Illustration numbers come from `src/content`, the same demo quote the app uses.
- Run `npm run check` and `npm run build` before committing.
- npm is the package manager; `package-lock.json` is the only lockfile.
- Commit as `Jagannath Patro <jagannathpatro234@gmail.com>`.
