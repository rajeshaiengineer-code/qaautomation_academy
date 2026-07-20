/**
 * File: custom-fixture.fixture.js
 * Purpose: Reusable loggedInPage fixture + a composed cartWithOneItem fixture.
 */
const base = require('@playwright/test');

exports.test = base.test.extend({
  loggedInPage: async ({ page }, use) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await use(page);
  },

  cartWithOneItem: async ({ loggedInPage }, use) => {
    await loggedInPage
      .locator('.inventory_item')
      .first()
      .getByRole('button', { name: 'Add to cart' })
      .click();
    await use(loggedInPage);
  },
});

exports.expect = base.expect;
