/**
 * File: login.spec.js
 * Purpose: Login feature tests for SauceDemo using POM fixtures.
 * Why this file exists: Validates authentication flows mapped to industry test cases TC-001–TC-007.
 * Usage:
 *   npx playwright test tests/login.spec.js
 *   npx playwright test --grep @smoke
 * Best practices:
 *   - One behavior per test; use data-driven loops for credential matrices
 *   - Tag smoke cases sparingly for fast CI subsets
 */
import { test, expect } from '../fixtures/test.fixture.js';
import { ROUTES } from '../constants/urls.js';
import { USERS } from '../constants/users.js';
import usersData from '../test-data/users.json' with { type: 'json' };

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('successful login with standard_user @smoke @regression', async ({
    loginPage,
    inventoryPage,
    page,
  }) => {
    await loginPage.login(USERS.standard.username, USERS.standard.password);

    await expect(page).toHaveURL(new RegExp(`${ROUTES.inventory}$`));
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.inventoryItems).toHaveCount(6);
  });

  test('locked out user sees error @regression', async ({ loginPage, page }) => {
    await loginPage.login(USERS.lockedOut.username, USERS.lockedOut.password);

    await expect(page).toHaveURL(new RegExp(`${ROUTES.login}$|index\\.html$`));
    await expect(loginPage.errorMessage).toHaveText(
      'Epic sadface: Sorry, this user has been locked out.',
    );
  });

  for (const invalid of usersData.invalidCredentials) {
    test(`login validation: ${invalid.case} @regression`, async ({ loginPage }) => {
      await loginPage.login(invalid.username, invalid.password);
      await expect(loginPage.errorMessage).toHaveText(invalid.expectedError);
    });
  }
});
