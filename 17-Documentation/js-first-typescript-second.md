# JavaScript First, TypeScript Second

## Policy

This academy teaches and implements **JavaScript first**, then provides **TypeScript** as a secondary path for comparison and industry adoption.

## Why JavaScript first

- Lower barrier for absolute beginners and manual testers
- Familiar transition for many Selenium engineers
- Faster feedback loop while learning Playwright concepts
- Matches common entry points in Node-based tooling

## Why TypeScript second

- Strong industry adoption in mature Playwright codebases
- Types document intent for page objects and fixtures
- Helps learners compare dynamic vs typed automation code
- Prepares SDETs for enterprise repositories

## Authoring rules

1. Explain the concept in prose once (language-agnostic where possible).
2. Show a **JavaScript** example first.
3. Show a **TypeScript** equivalent after, when types add learning value or when the module has a `typescript/` twin.
4. Do not require TypeScript to complete beginner modules `00`–`02`.
5. In `03` and `04`, complete the `javascript/` framework before filling `typescript/`.

## Learner rules

| Goal | Path |
|------|------|
| Learn automation as soon as possible | Stay on JavaScript through POM |
| Target typed enterprise stacks | After JS POM works, study the TypeScript twin |
| Python track | Separate module `07`; do not mix into JS lessons |

## Example teaching order (snippet)

```javascript
// JavaScript first
const { test, expect } = require('@playwright/test');

test('login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory/);
});
```

```typescript
// TypeScript equivalent (after JS is understood)
import { test, expect } from '@playwright/test';

test('login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory/);
});
```

## Related

- [coding-standards.md](coding-standards.md)
- [architecture.md](architecture.md)
- [../03-Playwright-POM-Framework/README.md](../03-Playwright-POM-Framework/README.md)
