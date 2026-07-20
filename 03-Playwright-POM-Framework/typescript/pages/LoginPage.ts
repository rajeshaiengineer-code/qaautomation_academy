/**
 * File: LoginPage.ts
 * Purpose: Encapsulate SauceDemo login page interactions and locators.
 * Why this file exists: Keep login selectors and actions out of test specs (POM).
 * Usage:
 *   const loginPage = new LoginPage(page);
 *   await loginPage.login('standard_user', 'secret_sauce');
 * Best practices:
 *   - Use data-test locators provided by SauceDemo
 */
import type { Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { ROUTES } from '../constants/urls.js';

export class LoginPage extends BasePage {
  get usernameInput(): Locator {
    return this.page.getByTestId('username');
  }

  get passwordInput(): Locator {
    return this.page.getByTestId('password');
  }

  get loginButton(): Locator {
    return this.page.getByTestId('login-button');
  }

  get errorMessage(): Locator {
    return this.page.getByTestId('error');
  }

  async open(): Promise<void> {
    await this.goto(ROUTES.login);
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async enterUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
  }

  async enterPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async submitLogin(): Promise<void> {
    await this.loginButton.click();
  }
}
