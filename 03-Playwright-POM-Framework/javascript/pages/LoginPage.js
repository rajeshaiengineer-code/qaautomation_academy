/**
 * File: LoginPage.js
 * Purpose: Encapsulate SauceDemo login page interactions and locators.
 * Why this file exists: Keep login selectors and actions out of test specs (POM).
 * Usage:
 *   const loginPage = new LoginPage(page);
 *   await loginPage.login('standard_user', 'secret_sauce');
 * Best practices:
 *   - Use data-test locators provided by SauceDemo
 *   - Do not assert inside login() unless using an explicit verify helper
 */
import { BasePage } from './BasePage.js';
import { ROUTES } from '../constants/urls.js';

export class LoginPage extends BasePage {
  /** @returns {import('@playwright/test').Locator} */
  get usernameInput() {
    return this.page.getByTestId('username');
  }

  /** @returns {import('@playwright/test').Locator} */
  get passwordInput() {
    return this.page.getByTestId('password');
  }

  /** @returns {import('@playwright/test').Locator} */
  get loginButton() {
    return this.page.getByTestId('login-button');
  }

  /** @returns {import('@playwright/test').Locator} */
  get errorMessage() {
    return this.page.getByTestId('error');
  }

  /** Open the login page. */
  async open() {
    await this.goto(ROUTES.login);
  }

  /**
   * Fill credentials and submit the login form.
   * @param {string} username
   * @param {string} password
   */
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /**
   * Fill only the username field (useful for validation tests).
   * @param {string} username
   */
  async enterUsername(username) {
    await this.usernameInput.fill(username);
  }

  /**
   * Fill only the password field.
   * @param {string} password
   */
  async enterPassword(password) {
    await this.passwordInput.fill(password);
  }

  /** Click login without changing fields. */
  async submitLogin() {
    await this.loginButton.click();
  }
}
