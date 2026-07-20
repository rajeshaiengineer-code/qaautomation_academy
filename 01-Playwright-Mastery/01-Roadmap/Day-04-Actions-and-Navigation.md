# Day 04 — Actions and Navigation

## Learning objectives

- Perform the core action set: `click`, `fill`, `type`, `check`, `selectOption`, `hover`
- Navigate with `goto`, `goBack`, `goForward`, `reload` and understand wait behavior
- Understand Playwright's actionability checks (visible, stable, enabled, receives events)
- Read and use action options (`force`, `timeout`, `trial`)

## Estimated time

4–5 hours

## Theory

Every Playwright action first performs **actionability checks**: the element must be attached to the DOM, visible, stable (not animating), enabled, and (for most actions) able to receive events (not obscured). Playwright retries these checks until they pass or the timeout expires — this is the core reason Playwright tests need far fewer manual waits than Selenium tests.

Common actions:

| Action | Use for |
|--------|---------|
| `click()` / `dblclick()` | Buttons, links |
| `fill()` | Clear + set input value directly (fast, preferred) |
| `pressSequentially()` | Simulate real keystrokes (rare; slower, use for keypress-driven UI) |
| `check()` / `uncheck()` | Checkboxes/radios |
| `selectOption()` | `<select>` dropdowns |
| `hover()` | Reveal hover-only menus |
| `focus()` / `blur()` | Focus management |

Navigation methods (`page.goto`, `link.click()` followed by navigation) wait for the `load` event by default; you rarely need manual `waitForNavigation` in modern Playwright because actions that trigger navigation already wait for it.

```mermaid
flowchart LR
  locate[Locate_Element] --> check[Actionability_Checks]
  check --> retry{Passing}
  retry -- no --> check
  retry -- yes --> act[Perform_Action]
  act --> settle[Wait_For_Load_State]
```

## Practical Session

1. Extend the login flow with form interactions on SauceDemo's inventory page:

   ```javascript
   const { test, expect } = require('@playwright/test');

   test.beforeEach(async ({ page }) => {
     await page.goto('/');
     await page.getByPlaceholder('Username').fill('standard_user');
     await page.getByPlaceholder('Password').fill('secret_sauce');
     await page.getByRole('button', { name: 'Login' }).click();
   });

   test('sort products low to high using selectOption', async ({ page }) => {
     await page.locator('.product_sort_container').selectOption('lohi');
     const firstPrice = await page.locator('.inventory_item_price').first().textContent();
     expect(firstPrice).toBe('$7.99');
   });

   test('add to cart, go to cart, remove item, and navigate back', async ({ page }) => {
     await page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' })
       .getByRole('button', { name: 'Add to cart' }).click();

     await page.getByTestId('shopping-cart-link').click();
     await expect(page).toHaveURL(/cart.html/);

     await page.getByRole('button', { name: 'Remove' }).click();
     await expect(page.locator('.cart_item')).toHaveCount(0);

     await page.goBack();
     await expect(page).toHaveURL(/inventory.html/);
   });

   test('checkout form fill using fill() on each field', async ({ page }) => {
     await page.locator('.inventory_item').first().getByRole('button', { name: 'Add to cart' }).click();
     await page.getByTestId('shopping-cart-link').click();
     await page.getByRole('button', { name: 'Checkout' }).click();

     await page.getByPlaceholder('First Name').fill('Jane');
     await page.getByPlaceholder('Last Name').fill('Doe');
     await page.getByPlaceholder('Zip/Postal Code').fill('12345');
     await page.getByRole('button', { name: 'Continue' }).click();

     await expect(page).toHaveURL(/checkout-step-two.html/);
   });
   ```

2. Try `force: true` on a click deliberately hitting a disabled/obscured element and observe why it is dangerous.
3. Compare `fill()` vs `pressSequentially()` timing using `console.time`.

## Revision

- Actionability checklist Playwright runs before every action
- `fill()` vs `pressSequentially()` — when each is appropriate
- Why explicit `waitForNavigation` is rarely needed today

## Homework

Write a test that changes the sort dropdown through all four options (`az`, `za`, `lohi`, `hilo`) in one test and asserts the first product name/price changes appropriately each time.

## Mini Project

Automate the full SauceDemo checkout: add two products, go to cart, checkout, fill the form, continue, finish, and assert the "Thank you for your order!" message appears. Keep the test to a single, readable flow with comments marking each phase.

## Interview Questions

1. What actionability checks does Playwright perform before a click?
2. What's the difference between `fill()` and `pressSequentially()`?
3. Why do most modern Playwright tests not need an explicit `waitForNavigation` call?
4. When would you use `{ force: true }` and why is it risky?
5. How does `selectOption()` differ from clicking a custom (non-native) dropdown?

## Common Mistakes

- Using `pressSequentially()` everywhere out of habit, slowing the suite down for no benefit
- Using `force: true` to "fix" a flaky click instead of fixing the real actionability issue
- Clicking a link and manually adding `page.waitForTimeout(2000)` instead of trusting auto-wait
- Not asserting between action steps, so failures only surface many steps later with unclear cause

## Best Practices

- Prefer `fill()` for text inputs; reserve `pressSequentially()` for keystroke-sensitive widgets (autocomplete, masked inputs)
- Add a short assertion after each meaningful action to fail fast and close to the cause
- Never use `waitForTimeout()` as a substitute for actionability/auto-waiting
- Group a multi-step flow (like checkout) with comments per phase for readability

## Real-world Examples

Checkout flows, multi-step forms, and settings pages are the most common "long action chain" tests in real QA suites — SauceDemo's 3-step checkout mirrors production e-commerce checkout flows almost exactly.

## Playwright mapping

Actions are how every test *does* something; combined with Day 03 locators and Day 05 assertions, they form the complete Arrange-Act-Assert loop used in every spec you will write from here on.

## Resources

- https://playwright.dev/docs/input
- https://playwright.dev/docs/actionability
- [../04-Actions/](../04-Actions/README.md)

## Related lessons

- Concept folder: [../04-Actions/](../04-Actions/README.md)

## Expected Outcome

You can drive multi-step UI flows (sorting, cart, checkout) confidently using the correct action for each widget type, without unnecessary manual waits.

## Daily Checklist

- [ ] Sort dropdown test passing
- [ ] Cart add/remove/navigate-back test passing
- [ ] Checkout form-fill test passing
- [ ] Homework: all four sort options verified
- [ ] Mini project: full checkout flow to "Thank you" message
- [ ] Interview questions answered aloud
