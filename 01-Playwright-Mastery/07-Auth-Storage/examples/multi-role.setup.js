/**
 * File: multi-role.setup.js
 * Purpose: Demonstrate saving storage state for two different SauceDemo roles.
 * In a real project this logic would be split into standard.setup.js and problem.setup.js
 * and wired to separate Playwright projects with `dependencies`, per the lesson.
 */
const { test } = require('@playwright/test');

const roles = [
  { name: 'standard', username: 'standard_user' },
  { name: 'problem', username: 'problem_user' },
];

for (const role of roles) {
  test(`authenticate as ${role.username}`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill(role.username);
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForURL(/inventory.html/);

    await page.context().storageState({ path: `playwright/.auth/${role.name}.json` });
  });
}
