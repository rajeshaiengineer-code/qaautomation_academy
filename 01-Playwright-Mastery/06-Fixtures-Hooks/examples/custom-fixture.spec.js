/**
 * File: custom-fixture.spec.js
 * Purpose: Consume the loggedInPage and cartWithOneItem fixtures -- no login code here at all.
 */
const { test, expect } = require('./custom-fixture.fixture');

test('loggedInPage fixture skips repeated login code', async ({ loggedInPage }) => {
  await expect(loggedInPage.locator('.title')).toHaveText('Products');
});

test('cartWithOneItem fixture composes on top of loggedInPage', async ({ cartWithOneItem }) => {
  await expect(cartWithOneItem.locator('.shopping_cart_badge')).toHaveText('1');
});
