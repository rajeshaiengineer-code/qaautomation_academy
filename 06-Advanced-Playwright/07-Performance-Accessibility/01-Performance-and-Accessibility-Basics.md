# Performance and Accessibility Basics

## What
**Performance:** measure load timing, Core Web Vitals proxies. **Accessibility:** `@axe-core/playwright` or built-in aria snapshots.

## Why
Catch regressions before production; compliance (WCAG) for public apps.

## When
Smoke perf budget on key pages; a11y scan on checkout/login flows.

## Where
```javascript
const { injectAxe, checkA11y } = require('@axe-core/playwright');
```

## Advantages
Automated WCAG checks; repeatable perf marks via `page.metrics()` or Lighthouse CI integration.

## Disadvantages
A11y tools catch ~30-40% of issues; perf varies in CI.

## Best practices
Scan stable pages post-load; set thresholds not absolutes; ignore known third-party violations via tags.

## Common mistakes
Running a11y on empty loading skeleton; comparing local perf to CI directly.

## Homework
Add axe scan to SauceDemo login page; log navigation timing for inventory page.

## Interview questions
1. a11y automation limits?
2. How reduce perf flake in CI?


## Examples

See `examples/` in this folder.
