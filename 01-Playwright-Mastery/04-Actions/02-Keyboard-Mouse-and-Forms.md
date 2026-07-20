# Keyboard, Mouse, and Multi-Step Forms

## What

Keyboard input APIs (`locator.press()`, `page.keyboard.press()`, `pressSequentially()`), low-level mouse control (`page.mouse`), and patterns for driving multi-step forms like SauceDemo's 3-step checkout.

## Why

Some interactions (keyboard shortcuts, key combinations, custom widgets that don't respond to native events) need lower-level control than `click()`/`fill()` provide. Multi-step forms need a clear, readable structure so a long action chain stays maintainable.

## When

Use keyboard APIs for shortcuts (`Ctrl+A`), form submission via `Enter`, or widgets that require real keystroke events. Use mouse APIs only for custom drag/hover-path/canvas scenarios that locator-level actions can't express.

## Where

Checkout flows, search-with-autocomplete, and keyboard-accessible navigation testing across this academy's projects and real applications.

## Advantages

- `press()`/`pressSequentially()` cover shortcuts and per-keystroke widgets that `fill()` cannot
- `page.mouse` provides pixel-level control for edge cases (canvas drawing, custom drag)
- Clear phase-by-phase structure makes long flows (checkout) reviewable

## Disadvantages

- Raw mouse coordinates are brittle across viewport sizes if used unnecessarily
- `pressSequentially()` is slower than `fill()` — don't default to it

## Syntax

```javascript
await page.getByPlaceholder('Password').press('Enter');
await page.keyboard.press('Control+A');
await page.getByPlaceholder('Username').pressSequentially('standard_user', { delay: 50 });

await page.mouse.move(100, 200);
await page.mouse.down();
await page.mouse.move(300, 200);
await page.mouse.up();
```

## Example

```javascript
const { test, expect } = require('@playwright/test');

test('submit login with Enter instead of clicking the button', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByPlaceholder('Password').press('Enter');

  await expect(page).toHaveURL(/inventory.html/);
});

test('three-step checkout structured by phase', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Phase 1: add item and go to cart
  await page.locator('.inventory_item').first().getByRole('button', { name: 'Add to cart' }).click();
  await page.getByTestId('shopping-cart-link').click();

  // Phase 2: checkout info
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByPlaceholder('First Name').fill('Jane');
  await page.getByPlaceholder('Last Name').fill('Doe');
  await page.getByPlaceholder('Zip/Postal Code').fill('12345');
  await page.getByRole('button', { name: 'Continue' }).click();

  // Phase 3: finish
  await page.getByRole('button', { name: 'Finish' }).click();
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
});
```

## TypeScript equivalent

```typescript
await page.getByPlaceholder('Password').press('Enter');
```

## Real-world example

Banking and insurance multi-step forms (KYC, claims) commonly span 3-6 steps; structuring the test in clearly commented phases (as above) is standard practice for readability and maintainability.

## Industry usage

Keyboard-shortcut testing is common in productivity apps (Gmail-style `j`/`k` navigation, `Ctrl+S` save) where accessibility and power-user efficiency matter.

## Best practices

- Default to `click()`/`fill()`; reach for keyboard/mouse APIs only when necessary
- Break long multi-step flows into clearly commented phases
- Assert at least once per phase of a multi-step flow, not only at the very end
- Use `press('Enter')` deliberately to test form-submission-via-keyboard as its own scenario, not as your only login test

## Common mistakes

- Using raw `page.mouse` coordinates for something `click()`/`hover()` would already handle
- Writing a 40-line multi-step form test with zero comments or phase structure
- Only asserting the final outcome of a multi-step flow, making failures hard to localize to a specific step
- Forgetting `{ delay }` when a widget genuinely needs per-keystroke timing via `pressSequentially()`

## Screenshot placeholder

`assets/checkout-three-phases.png` — SauceDemo checkout steps 1-2-3 annotated as phases.

## Playwright mapping

This lesson feeds directly into [Day 04](../01-Roadmap/Day-04-Actions-and-Navigation.md) and [Day 11 — Frames, Tabs, Mouse, Keyboard](../01-Roadmap/Day-11-Frames-Tabs-Mouse-and-Keyboard.md) for deeper mouse/keyboard work.

## Practice exercises

1. Rewrite the login test to submit via `Enter` on the username field instead of the password field — observe if it still works.
2. Add a phase-by-phase comment structure to any existing multi-step test you've written.

## Interview questions

1. When would you use `page.mouse` directly instead of locator-level actions?
2. What's the practical difference between `press('Enter')` on a field and clicking a submit button?
3. Why is structuring a multi-step form test into commented phases considered a best practice?

## Related lessons

- [01-Common-Actions.md](./01-Common-Actions.md)
- [Day 04 — Actions and Navigation](../01-Roadmap/Day-04-Actions-and-Navigation.md)
- [Day 11 — Frames, Tabs, Mouse, Keyboard](../01-Roadmap/Day-11-Frames-Tabs-Mouse-and-Keyboard.md)

## Examples

- [`examples/keyboard-and-forms.spec.js`](./examples/keyboard-and-forms.spec.js)
