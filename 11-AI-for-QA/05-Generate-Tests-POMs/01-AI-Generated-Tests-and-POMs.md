# AI-Generated Tests and Page Objects

## What

Using LLMs to scaffold **Page Object Model** classes and **spec files** from requirements, screenshots, or DOM snippets.

## Why

Jump-start coverage while human reviewer enforces locators, waits, and assertions.

## Workflow

1. **Input:** User story + URL or DOM excerpt
2. **Prompt:** POM first, then specs using POM only (no raw locators in tests)
3. **Generate:** AI output
4. **Verify:** Run tests; fix strict mode / timing issues
5. **Integrate:** Match [03-POM-Framework](../../03-Playwright-POM-Framework/README.md) folder layout

## Prompt template — POM

```
Create LoginPage.js for Playwright JS POM:
- URL: https://www.saucedemo.com
- Methods: goto(), login(user, pass), getErrorMessage()
- Locators: private constructor locators using getByRole/getByPlaceholder
- No assertions in page class
Match pattern: export class LoginPage { constructor(page) ... }
```

## Prompt template — specs

```
Using LoginPage from @pages/LoginPage.js write 3 tests:
valid login, invalid password, locked user.
Import { test, expect } from '@playwright/test'.
Tag @login @smoke on happy path.
```

## Best practices

- One-shot POM, then tests — reduces locator drift
- Ask AI to explain each locator choice
- Run `--headed` once to validate

## Common mistakes

- Locators from outdated DOM snapshot
- Assertions inside Page Objects
- Missing `await` on async methods

## Practice exercises

1. Generate POM for SauceDemo cart page; manually fix 2 locators.
2. Compare AI POM to hand-written from module 03.

## Interview questions

1. How do you structure prompts for POM-first generation?
2. What must always be human-verified?
