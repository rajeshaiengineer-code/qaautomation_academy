/**
 * File: auth-headers.spec.js
 * Purpose: Login, token usage, and negative auth tests with ReqRes.
 */
const { test, expect } = require('@playwright/test');

test('successful login returns token', async ({ request }) => {
  const response = await request.post('https://reqres.in/api/login', {
    data: {
      email: 'eve.holt@reqres.in',
      password: 'cityslicka',
    },
  });
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.token).toBeTruthy();
});

test('custom API key header pattern', async ({ request }) => {
  const apiKey = process.env.PRACTICE_API_KEY || 'demo-key-not-secret';
  const response = await request.get('https://reqres.in/api/users/1', {
    headers: {
      'X-Api-Key': apiKey,
      Authorization: 'Bearer demo-token-for-structure-only',
    },
  });
  expect(response.status()).toBe(200);
});

test('missing credentials on login returns 400', async ({ request }) => {
  const response = await request.post('https://reqres.in/api/login', {
    data: {},
  });
  expect(response.status()).toBe(400);
});
