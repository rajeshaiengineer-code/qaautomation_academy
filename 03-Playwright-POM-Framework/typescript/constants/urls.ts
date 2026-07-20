/**
 * File: urls.ts
 * Purpose: SauceDemo route paths relative to baseURL.
 * Why this file exists: Avoid scattering path strings across page objects and tests.
 * Usage:
 *   import { ROUTES } from '../constants/urls.js';
 * Best practices:
 *   - Store paths, not full URLs (baseURL lives in playwright.config.ts)
 */
export const ROUTES = {
  login: '/',
  inventory: '/inventory.html',
  cart: '/cart.html',
  checkoutStepOne: '/checkout-step-one.html',
  checkoutStepTwo: '/checkout-step-two.html',
  checkoutComplete: '/checkout-complete.html',
} as const;

export type RouteKey = keyof typeof ROUTES;
