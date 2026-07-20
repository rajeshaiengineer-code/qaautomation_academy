/**
 * File: login.steps.js
 * Purpose: Step definitions for login.feature scenarios.
 * Why this file exists: Map Gherkin steps to LoginPage actions and Playwright assertions.
 * Usage:
 *   Loaded automatically by cucumber.js.
 * Best practices:
 *   - Steps should read like business language; delegate to page objects
 */
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ROUTES } from '../constants/urls.js';

Given('I am on the SauceDemo login page', async function () {
  await this.loginPage.open();
});

Given('I am logged in as {string}', async function (username) {
  await this.loginPage.open();
  await this.loginPage.login(username, this.env.password);
  await expect(this.inventoryPage.inventoryContainer).toBeVisible();
});

When('I login with username {string} and password {string}', async function (username, password) {
  await this.loginPage.login(username, password);
});

Then('I should see the products page', async function () {
  await expect(this.page).toHaveURL(new RegExp(`${ROUTES.inventory}$`));
  await expect(this.inventoryPage.title).toHaveText('Products');
});

Then('I should see login error {string}', async function (expectedError) {
  await expect(this.loginPage.errorMessage).toHaveText(expectedError);
});
