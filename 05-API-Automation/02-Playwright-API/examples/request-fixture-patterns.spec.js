/**
 * File: request-fixture-patterns.spec.js
 * Purpose: Helper patterns — baseURL-style paths, headers, and response parsing.
 */
const { test, expect } = require('@playwright/test');

async function getJson(request, url) {
  const response = await request.get(url);
  expect(response.ok(), `GET ${url} failed with ${response.status()}`).toBeTruthy();
  return response.json();
}

test('helper — fetch and assert nested fields', async ({ request }) => {
  const body = await getJson(request, 'https://reqres.in/api/users/2');
  expect(body.data.email).toContain('@');
  expect(body.data.first_name).toBeTruthy();
});

test('headers — custom Accept and User-Agent', async ({ request }) => {
  const response = await request.get('https://reqres.in/api/users?page=1', {
    headers: {
      Accept: 'application/json',
      'X-Test-Run': 'playwright-api-module',
    },
  });
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');
});

test('query params via URL', async ({ request }) => {
  const response = await request.get('https://reqres.in/api/users', {
    params: { page: 2 },
  });
  const body = await response.json();
  expect(body.page).toBe(2);
});
