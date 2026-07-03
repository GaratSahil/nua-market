# Nua Mini Commerce

A small production-style e-commerce frontend built for the Nua assignment. It uses React, TypeScript, Vite, SCSS modules, Fake Store API product data, URL-backed product variants, and a localStorage-backed cart drawer.

## Setup

```bash
npm install
npm run dev
```

Useful checks:

```bash
npm run build
npm run test
npm run lighthouse
```

## Design decisions

- React Context is used for the cart because the global state surface is intentionally small: cart items, totals, and drawer visibility. A heavier state library would add more project weight than value here.
- Fake Store API only provides one image per product and no variant inventory. I kept product data remote, then layered deterministic local variant data on top so every product has colour, size, low-stock, and sold-out states without needing a separate backend.
- Variant selection is reflected in the URL with `color` and `size` query params, so product detail pages are deep-linkable and refresh-safe.
- Add to cart goes through a mock async function with a small failure rate to demonstrate loading and error states.
- Lighthouse instructions live in `docs/LIGHTHOUSE.md`; save the final audit screenshot/report in `docs/` before submission.

## Trade-offs

- The hosted URL is not filled in from this local environment. Add the Vercel or Netlify URL here after deployment.
- The local sandbox could not attach Lighthouse CLI to headless Chrome, so the final Lighthouse screenshot should be generated manually in Chrome after deployment or from the local app.

## Live URL

Pending deployment.
