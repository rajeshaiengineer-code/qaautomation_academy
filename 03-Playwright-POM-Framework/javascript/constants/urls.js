/**
 * File: urls.js
 * Purpose: SauceDemo route paths relative to baseURL.
 * Why this file exists: Avoid scattering path strings across page objects and tests.
 * Usage:
 *   import { ROUTES } from '../constants/urls.js';
 *   await this.page.goto(ROUTES.login);
 * Best practices:
 *   - Store paths, not full URLs (baseURL lives in playwright.config.js)
 *   - Name routes after user-facing pages
 */
export const ROUTES = {
  login: '/',
  inventory: '/inventory.html',
  cart: '/cart.html',
  checkoutStepOne: '/checkout-step-one.html',
  checkoutStepTwo: '/checkout-step-two.html',
  checkoutComplete: '/checkout-complete.html',
};
