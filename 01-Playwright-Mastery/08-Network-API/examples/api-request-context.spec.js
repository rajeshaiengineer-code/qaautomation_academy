/**
 * File: api-request-context.spec.js
 * Purpose: Demonstrate the `request` fixture for browser-independent API calls.
 */
const { test, expect } = require('@playwright/test');

test('GET a single resource', async ({ request }) => {
  const response = await request.get('https://reqres.in/api/users/2');
  expect(response.ok()).toBeTruthy();

  const body = await response.json();
  expect(body.data.id).toBe(2);
});

test('GET a list resource', async ({ request }) => {
  const response = await request.get('https://reqres.in/api/users?page=2');
  expect(response.status()).toBe(200);
});

test('GET a missing resource returns 404', async ({ request }) => {
  const response = await request.get('https://reqres.in/api/unknown/23');
  expect(response.status()).toBe(404);
});
