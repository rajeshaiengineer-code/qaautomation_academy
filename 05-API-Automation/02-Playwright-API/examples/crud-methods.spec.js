/**
 * File: crud-methods.spec.js
 * Purpose: Demonstrate GET, POST, PUT, PATCH, DELETE against JSONPlaceholder.
 */
const { test, expect } = require('@playwright/test');

const BASE = 'https://jsonplaceholder.typicode.com';

test('GET — read a post', async ({ request }) => {
  const response = await request.get(`${BASE}/posts/1`);
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.id).toBe(1);
  expect(body).toHaveProperty('title');
});

test('POST — create a post', async ({ request }) => {
  const response = await request.post(`${BASE}/posts`, {
    data: { title: 'API test', body: 'Created via Playwright', userId: 1 },
  });
  expect(response.status()).toBe(201);
  const body = await response.json();
  expect(body.title).toBe('API test');
});

test('PUT — replace a post', async ({ request }) => {
  const response = await request.put(`${BASE}/posts/1`, {
    data: { id: 1, title: 'Replaced', body: 'Full replace', userId: 1 },
  });
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.title).toBe('Replaced');
});

test('PATCH — partial update', async ({ request }) => {
  const response = await request.patch(`${BASE}/posts/1`, {
    data: { title: 'Patched title only' },
  });
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.title).toBe('Patched title only');
});

test('DELETE — remove a post', async ({ request }) => {
  const response = await request.delete(`${BASE}/posts/1`);
  expect(response.status()).toBe(200);
});
