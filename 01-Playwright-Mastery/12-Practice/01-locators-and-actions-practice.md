# Practice — Locators and Actions (15 tasks)

All tasks target [SauceDemo](https://www.saucedemo.com) unless noted. Write each as an independent Playwright test in JavaScript. Aim for `getByRole`/`getByTestId` locators first.

1. **LA01.** Log in as `standard_user` and assert the inventory title reads "Products".
2. **LA02.** Locate all six product names using `.inventory_item_name` and assert the collection's count is 6.
3. **LA03.** Scope a locator to the "Sauce Labs Onesie" row specifically and click its "Add to cart" button without affecting any other row.
4. **LA04.** Use `getByTestId('shopping-cart-link')` to navigate to the cart page and assert the URL.
5. **LA05.** Sort products using `selectOption('za')` and assert the first product name matches the expected Z-first item.
6. **LA06.** Add three different products (by name) to the cart and assert the cart badge shows `3`.
7. **LA07.** Remove one product from the cart using a "Remove" button scoped to its specific row, and assert the badge decreases correctly.
8. **LA08.** Use `.filter({ hasText: ... })` to find the cheapest-named product and assert its price text.
9. **LA09.** Click the hamburger menu, then use `getByRole('link', { name: 'Logout' })` to log out, and assert you're back on the login page.
10. **LA10.** Use `getByPlaceholder` for both username and password fields in one login helper function, then call it from two different tests.
11. **LA11.** Assert that the cart icon (`getByTestId('shopping-cart-link')`) is visible immediately after login, before adding anything.
12. **LA12.** Click on a product name link (not the Add to cart button) and assert you land on that product's detail page with the correct title.
13. **LA13.** From a product detail page, click "Back to products" and assert you return to the inventory grid.
14. **LA14.** Use `.nth(0)` and `.nth(5)` to assert the first and last product names after sorting A→Z.
15. **LA15.** Write a test that fails intentionally with a wrong locator, then fix it — document in a comment what the original mistake was.

## Submission guidance

Each task should be its own `test()` in a shared `locators-actions-practice.spec.js` file. Use `test.describe()` to group tasks 1-7 (inventory/cart) separately from tasks 8-15 (navigation/detail pages).

## Related

- [../03-Locators/README.md](../03-Locators/README.md)
- [../04-Actions/README.md](../04-Actions/README.md)
