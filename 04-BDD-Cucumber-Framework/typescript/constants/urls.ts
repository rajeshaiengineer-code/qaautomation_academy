/**
 * File: urls.ts
 * Purpose: SauceDemo route paths for BDD step definitions and page objects.
 * Why this file exists: Avoid duplicating path strings across features and steps.
 * Usage:
 *   import { ROUTES } from '../constants/urls.js';
 * Best practices:
 *   - Use relative paths; baseURL is set on browser context
 */
export const ROUTES = {
  login: '/',
  inventory: '/inventory.html',
  cart: '/cart.html',
  checkoutStepOne: '/checkout-step-one.html',
  checkoutStepTwo: '/checkout-step-two.html',
  checkoutComplete: '/checkout-complete.html',
} as const;
