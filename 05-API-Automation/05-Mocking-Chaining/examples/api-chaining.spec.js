/**
 * File: api-chaining.spec.js
 * Purpose: Chain login → create → read flow using ReqRes.
 */
const { test, expect } = require('@playwright/test');

test('chain — login then fetch user list', async ({ request }) => {
  const loginRes = await request.post('https://reqres.in/api/login', {
    data: { email: 'eve.holt@reqres.in', password: 'cityslicka' },
  });
  expect(loginRes.status()).toBe(200);
  const { token } = await loginRes.json();

  const listRes = await request.get('https://reqres.in/api/users?page=1', {
    headers: { Authorization: `Bearer ${token}` },
  });
  expect(listRes.status()).toBe(200);
  const listBody = await listRes.json();
  expect(listBody.data.length).toBeGreaterThan(0);
});

test('chain — create user then verify fields in response', async ({ request }) => {
  const createRes = await request.post('https://reqres.in/api/users', {
    data: { name: 'Chain User', job: 'SDET' },
  });
  expect(createRes.status()).toBe(201);
  const created = await createRes.json();
  expect(created.name).toBe('Chain User');
  expect(created.createdAt).toBeTruthy();
});
