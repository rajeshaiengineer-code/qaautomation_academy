/**
 * File: LoginPage.js
 * Purpose: Login page object for Cucumber step definitions.
 * Why this file exists: Keep Gherkin steps free of selectors and low-level Playwright calls.
 * Usage:
 *   await this.loginPage.login(username, password);
 * Best practices:
 *   - One page object per SauceDemo screen
 */
import { BasePage } from './BasePage.js';
import { ROUTES } from '../constants/urls.js';

export class LoginPage extends BasePage {
  get usernameInput() {
    return this.page.getByTestId('username');
  }

  get passwordInput() {
    return this.page.getByTestId('password');
  }

  get loginButton() {
    return this.page.getByTestId('login-button');
  }

  get errorMessage() {
    return this.page.getByTestId('error');
  }

  async open() {
    await this.goto(ROUTES.login);
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
