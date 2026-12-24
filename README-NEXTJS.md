# The Chaat Chef & Co. — Next.js migration

This is the parallel redevelopment branch. The current static website remains on `main` and is not changed by this migration.

## Stack
- Next.js App Router
- React + TypeScript
- Metadata API
- Generated sitemap and robots routes

## Local setup
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:3000.

## Important before production
- Copy the verified existing image assets into `public/assets` (the hero currently references `/assets/hero.jpg`).
- Build the menu and gallery pages using the existing supplied content and photography.
- Replace placeholder location/service content with verified business details and original copy.
- Confirm official service areas, address (if customer-facing), hours, phone/WhatsApp and business profile details.
- Add permanent redirects from legacy `.html` URLs when the new site launches.
- Do not deploy this branch to the production domain until QA and Search Console checks are complete.
