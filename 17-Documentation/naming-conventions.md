# Naming Conventions

## Folders

| Pattern | Example | Use |
|---------|---------|-----|
| `NN-Title-Case-With-Hyphens` | `00-JavaScript-Mastery` | Top-level and major sections |
| `NN-Topic-Name` | `02-Basics` | Ordered lesson groups |
| lowercase stack folders | `javascript/`, `typescript/` | Dual-stack implementations |
| purpose folders | `pages/`, `tests/`, `fixtures/` | Framework internals |

Do not use spaces in folder names.

## Lesson / day files

| Pattern | Example |
|---------|---------|
| `Day-XX-Topic-Name.md` | `Day-01-Variables-and-Types.md` |
| `NN-Topic-Name.md` | `03-Promises-and-Async.md` |
| `README.md` | Required in every folder |

## Code files

| Kind | JavaScript | TypeScript |
|------|------------|------------|
| Page object | `login.page.js` | `login.page.ts` |
| Test spec | `login.spec.js` | `login.spec.ts` |
| Fixture | `auth.fixture.js` | `auth.fixture.ts` |
| Helper / util | `string.helper.js`, `wait.utils.js` | same with `.ts` |
| Constants | `selectors.constants.js` | `.ts` |
| Config | `playwright.config.js` | `playwright.config.ts` |
| Feature (BDD) | `login.feature` | same |
| Step def | `login.steps.js` | `login.steps.ts` |

## Classes and functions

| Kind | Convention | Example |
|------|------------|---------|
| Class | PascalCase | `LoginPage`, `InventoryPage` |
| Function / method | camelCase | `addToCart`, `getErrorMessage` |
| Private-ish helper | camelCase, module-local | `normalizePrice` |
| Constant | SCREAMING_SNAKE or camelCase object | `DEFAULT_TIMEOUT`, `urls.base` |
| Test title | Human sentence in quotes | `'should login with valid user'` |

## Locators and selectors

- Prefer Playwright recommended locators in code (`getByRole`, `getByTestId`).
- If storing selector strings, use a clear name: `usernameInput`, `loginButton`.
- Avoid abbreviations like `btn1`, `el`, `xpathMain`.

## Environment variables

| Pattern | Example |
|---------|---------|
| `SCREAMING_SNAKE_CASE` | `BASE_URL`, `TEST_USER`, `TEST_PASSWORD` |
| Document in `.env.example` | Never commit real `.env` |

## Tags and annotations

| Kind | Example |
|------|---------|
| Playwright tag | `@smoke`, `@regression`, `@api` |
| Cucumber tag | `@login`, `@checkout`, `@wip` |

## Reports and artifacts

| Artifact | Name pattern |
|----------|--------------|
| Screenshot | `{test-title}-{timestamp}.png` (framework-managed) |
| Trace | Playwright default under test-results |
| Allure / HTML | generated under `reports/` (gitignored) |

## Git branches (contributors)

| Type | Pattern |
|------|---------|
| Docs | `docs/phase-2-day-01` |
| Feature | `feat/pom-base-page` |
| Fix | `fix/login-selector` |

## Related

- [coding-standards.md](coding-standards.md)
- [folder-map.md](folder-map.md)
