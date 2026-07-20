/**
 * File: login.steps.ts
 * Purpose: Step definitions for login.feature scenarios (TypeScript).
 * Why this file exists: Map Gherkin steps to LoginPage actions and Playwright assertions.
 * Usage:
 *   Loaded automatically by cucumber.js with tsx.
 * Best practices:
 *   - Steps should read like business language; delegate to page objects
 */
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ROUTES } from '../constants/urls.js';
import type { CustomWorld } from '../support/world.js';

Given('I am on the SauceDemo login page', async function (this: CustomWorld) {
  await this.loginPage.open();
});

Given('I am logged in as {string}', async function (this: CustomWorld, username: string) {
  await this.loginPage.open();
  await this.loginPage.login(username, this.env.password);
  await expect(this.inventoryPage.inventoryContainer).toBeVisible();
});

When(
  'I login with username {string} and password {string}',
  async function (this: CustomWorld, username: string, password: string) {
    await this.loginPage.login(username, password);
  },
);

Then('I should see the products page', async function (this: CustomWorld) {
  await expect(this.page!).toHaveURL(new RegExp(`${ROUTES.inventory}$`));
  await expect(this.inventoryPage.title).toHaveText('Products');
});

Then('I should see login error {string}', async function (this: CustomWorld, expectedError: string) {
  await expect(this.loginPage.errorMessage).toHaveText(expectedError);
});
