# Lighthouse

Lighthouse should be run after the app is available locally or on the hosted deployment.

## Captured result

The current manual Chrome audit is saved at `docs/lighthouse-screenshot.png`.

Scores from the captured report:

- Performance: 56
- Accessibility: 100
- Best Practices: 96
- SEO: 83

This screenshot was captured against the local app. A production deployment or `npm run preview` audit may produce different performance numbers because Vite's dev server is not optimized for Lighthouse performance scoring.

## Local run

Start the app:

```bash
npm run dev -- --host 127.0.0.1 --port 5174
```

In a second terminal, run:

```bash
npm run lighthouse
```

This writes:

- `docs/lighthouse-report.html`
- `docs/lighthouse-report.json`

## Manual Chrome run

If the CLI cannot attach to Chrome in a sandboxed environment:

1. Open the app in Chrome.
2. Open DevTools.
3. Go to the Lighthouse tab.
4. Run an audit for Performance, Accessibility, Best Practices, and SEO.
5. Save a screenshot as `docs/lighthouse-screenshot.png`.
6. Export the report as `docs/lighthouse-report.html` if available.

## Notes

The local sandbox blocked the CLI from connecting to headless Chrome, so the report should be generated manually in Chrome before final submission if needed.
