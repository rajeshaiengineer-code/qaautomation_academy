# Coding Standards

## Purpose

Keep all academy code educational, readable, and production-shaped.

## Principles

| Principle | Meaning here |
|-----------|--------------|
| Clean Code | Clear names, small functions, obvious intent |
| DRY | Share utilities; do not copy-paste page logic |
| KISS | Prefer simple solutions learners can explain |
| SOLID | Apply where it clarifies framework design (especially POM) |
| Modular design | Pages, helpers, fixtures, and config stay separated |

## Required file header

Every code file must start with a header comment:

```javascript
/**
 * File: login.page.js
 * Purpose: Encapsulate SauceDemo login page interactions.
 * Why this file exists: Keep login selectors and actions out of test specs (POM).
 * Usage:
 *   const loginPage = new LoginPage(page);
 *   await loginPage.login('standard_user', 'secret_sauce');
 * Best practices:
 *   - Use role/text locators before CSS/XPath
 *   - Do not assert inside page methods unless the method is explicitly a verify helper
 */
```

TypeScript files use the same sections in a block comment.

## Comments

- Explain **why**, not only **what**, when the reason is non-obvious.
- Public methods on page objects and helpers should have a short JSDoc.
- Avoid noisy comments that restate the next line of code.
- Mark learner-facing callouts with `// LEARN:` when teaching a pitfall.

## JavaScript style (primary)

- Prefer `const` / `let`; never `var`
- Prefer `async` / `await` over raw promise chains in examples
- Use meaningful names (`inventoryPage`, not `p1`)
- Keep modules focused; one primary export per page/helper file when practical
- Use ESM (`import` / `export`) in new framework code unless a lesson is specifically about CommonJS

## TypeScript style (secondary)

- Mirror the JavaScript structure file-for-file when providing a twin
- Add types that help learners; avoid overly clever generics in teaching samples
- Prefer `strict` config in framework projects

## Tests

- One clear behavior per test
- Arrange → Act → Assert structure
- Stable locators; no brittle absolute XPath in “best practice” samples
- Tag smoke/sanity/regression intentionally
- Never hardcode secrets; use env vars or `.env.example`

## Framework layout expectations

- `pages/` — page objects only
- `tests/` or `features/` — scenarios only
- `fixtures/` — Playwright fixtures / shared setup
- `utils/` / `helpers/` — reusable non-page logic
- `constants/` — shared constants
- `config/` — environment and Playwright config
- `test-data/` — data files
- `reports/` — output only (gitignored artifacts)

## Anti-patterns (do not teach as best practice)

- Sleeping with fixed `waitForTimeout` to “fix” flakiness
- Duplicating selectors across tests
- Giant “god” page classes with unrelated UI
- Mixing API setup and UI asserts without clear structure
- Committing `node_modules`, traces, or Allure results

## Related

- [naming-conventions.md](naming-conventions.md)
- [documentation-standards.md](documentation-standards.md)
- [js-first-typescript-second.md](js-first-typescript-second.md)
