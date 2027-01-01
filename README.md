# Riddoff Technologies

This directory builds the public website for www.riddoff.com. The separate AI Course app and infrastructure scripts have their own release processes.

## Work locally

Use Node 22 or newer and npm.

- Run `npm ci` and `npm run dev` to start the development server.
- Run `npx tsc -p tsconfig.app.json --noEmit` and `npm test -- --run` before a release.
- Run `npm run build` to generate the browser bundle, server-render each page and check internal links, local assets, heading counts and redirect destinations. Deploy only `dist`. The `dist-ssr` directory is a build intermediate.
- Run `npm run preview` to inspect the bundle locally. Verify Vercel redirects and the HTTP 404 response on a preview deployment.

## Maintain the site

- Edit the catalogue in `src/site/data.ts`. Give each entry a unique, stable ID. Define URL patterns and metadata in `src/site/routes.ts`. The sitemap, search and enquiry topics use that registry.
- Keep tenants separate from Riddoff’s products and project studies. The Work section currently includes ChaiQR, the ETRP simulation and two concepts, 4u and Dubai tower. The homepage shows the first four entries in the same order.
- Keep legacy addresses in both `routes.ts` and `vercel.json`. The original training page at `/careers` redirects to `/academy`. Hiring enquiries now use `/company/careers`. The RABOS and Control product URLs remain valid.
- The gallery uses existing product screenshots. The step-by-step examples use illustrative data. Product status and course availability should be checked with the relevant team before updating the copy.
- The contact form prepares a local email draft addressed to `system@riddoff.com`. The visitor reviews the draft and sends it from their email application. The website has no submission API or form database.
- Customer login and the education portal remain on their existing subdomains. This project does not deploy either application.

## Typography

Headings and product labels use Unbounded. Navigation, forms and body copy use Outfit. Editorial italics use Times New Roman when installed and fall back to Tinos. The font files and their open font licenses are in `public/fonts`. The original Riddoff, RABOS and MVBYOND artwork remains separate from the type system. The ICE wordmark includes its name and the lavender headset avatar inside the C. Use it as a single image without an additional text label.
