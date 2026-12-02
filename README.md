# APEX Auto

APEX Auto is an independent PAVANP portfolio demonstration for Australian automotive detailing, paint protection and customisation businesses. The production build is a static site with 17 HTML pages, a live AUD estimator, a rotatable WebGL vehicle and booking, quote and contact demonstrations.

## Local development

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
```

Production build and checks:

```sh
npm test
npm run build
npx playwright install chromium
npm run test:browser
npm run preview
```

Playwright starts its own preview server during the browser suite. To use a compatible system Chromium, set `APEX_CHROMIUM` to its executable path. On a fresh CI Linux image, use `npx playwright install --with-deps chromium`.

## Deploy independently

The built site runs on any standard static host. Build with `npm ci` and `npm run build`, then publish the contents of `dist/`. Relative asset and page links support deployment under a repository path or at a domain root. No server, database, account, API key, or ChatGPT subscription is required to run the site.

For GitHub Pages, open the repository’s **Settings → Pages → Build and deployment** and select **GitHub Actions** as the source. The included workflow runs the build and tests, then deploys successful pushes to `main`. If the initial run happened before Pages was enabled, rerun it from the **Actions** tab. GitHub Pages is available for public repositories on GitHub Free. No DNS change is required for the default GitHub Pages URL.

## Adapt this foundation for a customer

- Edit [src/content.js](src/content.js) for branding, location, opening hours, booking rules, pricing, services, vehicle choices, image mapping, motion defaults and site description.
- Edit [src/views.js](src/views.js) for page-specific metadata, composition, navigation, contact copy and form fields. Adjust colours, typography and spacing in [src/style.css](src/style.css).
- Replace the imagery in [public/media](public/media) with your own commissioned or appropriately licensed assets. The current imagery was generated for the demo. The before/after example uses a graded version of the same image and is marked illustrative. The detailing studio and gallery use the locally hosted, mesh-compressed Car Concept by Eric Chadwick. Attribution and license details are in [public/licenses/concept-car.txt](public/licenses/concept-car.txt). The appearance configurator uses the same detailed car, with interchangeable rim geometry, paint finishes, side and rear glass tint and illustrative film coverage. Body type and size describe the quote vehicle. Inter and Barlow Condensed are distributed under the SIL Open Font License.
- Update the favicon at [public/mark.svg](public/mark.svg), keep route names in sync with internal links, then run the tests and build. Each route has its own rendered HTML, title and description.
- For a real launch, supply verified contact details, hours, pricing and service claims. Connect and validate an actual booking or enquiry provider and add the business’s privacy disclosures before collecting personal data. The current forms do not send, store or charge anything, and their demo notices should remain until the live integrations are in place.

The hero uses responsive WebP images. The motion library loads only on suitable desktop devices. The 3D viewer loads on request and retains a static image if WebGL is unavailable. Forms, primary navigation and the comparison control support keyboard input. The site honours reduced-motion preferences.
