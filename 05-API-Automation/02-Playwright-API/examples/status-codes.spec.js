/**
 * File: status-codes.spec.js
 * Purpose: Assert common HTTP status codes with ReqRes and JSONPlaceholder.
 */
const { test, expect } = require('@playwright/test');

test('200 OK — existing user', async ({ request }) => {
  const response = await request.get('https://reqres.in/api/users/2');
  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();
});

test('201 Created — register user', async ({ request }) => {
  const response = await request.post('https://reqres.in/api/users', {
    data: { name: 'morpheus', job: 'leader' },
  });
  expect(response.status()).toBe(201);
  const body = await response.json();
  expect(body).toHaveProperty('id');
});

test('404 Not Found — unknown route', async ({ request }) => {
  const response = await request.get('https://reqres.in/api/unknown/999');
  expect(response.status()).toBe(404);
  expect(response.ok()).toBeFalsy();
});

test('400 Bad Request — login without password (ReqRes)', async ({ request }) => {
  const response = await request.post('https://reqres.in/api/login', {
    data: { email: 'eve.holt@reqres.in' },
  });
  expect(response.status()).toBe(400);
  const body = await response.json();
  expect(body.error).toBeTruthy();
});
