/**
 * File: route-interception.spec.js
 * Purpose: Demonstrate observing, blocking, and mocking network traffic.
 */
const { test, expect } = require('@playwright/test');

test('log requests made during page load', async ({ page }) => {
  const requestUrls = [];
  page.on('request', (req) => requestUrls.push(req.url()));

  await page.goto('https://www.saucedemo.com');

  expect(requestUrls.some((url) => url.includes('saucedemo.com'))).toBeTruthy();
});

test('block image requests and confirm login still works', async ({ page }) => {
  await page.route('**/*.{png,jpg,jpeg,svg}', (route) => route.abort());

  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.locator('.title')).toHaveText('Products');
});

test('mock a JSON response on a practice API route', async ({ page }) => {
  await page.route('**/api/users/2', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ data: { id: 2, first_name: 'Mocked' } }),
    })
  );

  const response = await page.request.get('https://reqres.in/api/users/2');
  const body = await response.json();
  expect(body.data.first_name).toBe('Mocked');
});
