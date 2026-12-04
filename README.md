# Litbuy Spreadsheet with QC

Independent Litbuy product navigation and order field notes. The site does not sell goods, access agent accounts, send support requests, inspect orders or authorize refunds. It is not an official Litbuy support service.

## Pages and features

Seven public pages: `/`, `/qc-issues`, `/order-issues`, `/shipping-issues`, `/guide`, `/about`, and `/privacy-policy`. The deep-navy/cyan editorial homepage includes an issue index, limited product shortcuts, an interactive case desk, three detailed troubleshooting guides, shopping-agent process context, prevention advice, community discussion and six FAQs. The shared directory footer provides category and brand navigation with independence and referral disclosures.

The case desk combines four issues and three order stages into evidence reminders, next-step questions and a neutral English message template. Copy feedback appears only after a successful clipboard write; blocked copying receives a manual fallback. Reset restores the default case. Selections stay in component memory; templates contain placeholders and are read-only. There is no account lookup, message submission or personal-data form.

Catalog links use `https://productsite-8wf.pages.dev/?view=styles&platform=litbuy` with supported filters and section-specific referral UTMs. Product links open in a new tab with `rel="nofollow sponsored noopener noreferrer"`. The catalog may include corresponding QC references where available; references are not the inspection record of a future order. Product illustrations are labeled category examples and link to categories rather than claiming an exact pictured-item match. Discord is for finding products and discussing after-sales experiences, not official account actions.

## Local development and checks

Use Node.js 22 and pnpm 10.15.1.

```bash
corepack enable
corepack prepare pnpm@10.15.1 --activate
pnpm install --frozen-lockfile
pnpm run dev --host 0.0.0.0 --port 3000
pnpm run build
pnpm run check
```

The build generates complete static page HTML in `.vitepress/dist`. Checks validate route-level metadata, internal anchors, product URL parameters and attributes, fonts/images, FAQ schema, the directory footer, twelve case combinations and Vue copy/reset state. No browser is needed.

## Cloudflare Pages

Connect this repository's `main` branch. Use Node.js 22, build command `corepack enable && corepack prepare pnpm@10.15.1 --activate && pnpm install --frozen-lockfile && pnpm run build`, and output directory `.vitepress/dist` with the repository root as the build root. The included GitHub Actions workflow builds and checks the site; it does not publish it.

The canonical origin is `https://litbuyspreadsheetwithqc.com`, following this project's domain convention. Route-specific canonical, Open Graph and Twitter metadata, a sitemap, robots file and FAQ/breadcrumb JSON-LD are generated at build time. The dedicated `404.html` is noindex. README and planning documents are excluded from public pages. A favicon is the temporary social-image fallback; dedicated share-image design is deferred.

Images and fonts are self-hosted. `scripts/asset-sources.json` records illustration provenance and the original site mark. Font licenses are in `public/fonts`. Review current seller, agent, carrier and destination rules for an actual purchase; guide text does not promise return windows, shipping outcomes or discounts.
