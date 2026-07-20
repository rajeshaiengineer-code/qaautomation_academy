# E-Commerce — Real-Time Project Brief

## Goal
Build a portfolio-ready Playwright automation suite for a **E-Commerce** domain application (use a public demo site or mock).

## Scope
Catalog, cart, checkout, payments sandbox, order history

## Suggested structure
```
e-commerce-tests/
  pages/
  tests/
  fixtures/
  test-data/
  playwright.config.js
```

## Must-have scenarios
1. Smoke login/access
2. Core create/read happy path
3. One negative validation
4. One end-to-end journey tagged `@e2e`
5. HTML report + trace on failure

## Acceptance criteria
- [ ] JS POM framework (link patterns from `03-Playwright-POM-Framework`)
- [ ] Data-driven cases where useful
- [ ] CI-ready npm scripts
- [ ] README with run steps

## Related modules
- [03-Playwright-POM-Framework](../../03-Playwright-POM-Framework/README.md)
- [05-API-Automation](../../05-API-Automation/README.md)
- [10-CI-CD](../../10-CI-CD/README.md)
