/**
 * File: schema-validation.spec.js
 * Purpose: Validate API responses with inline JSON Schema (no external deps required).
 * For production suites, install ajv: npm i -D ajv
 */
const { test, expect } = require('@playwright/test');

const reqResUserSchema = {
  type: 'object',
  required: ['data'],
  properties: {
    data: {
      type: 'object',
      required: ['id', 'email', 'first_name', 'last_name'],
      properties: {
        id: { type: 'number' },
        email: { type: 'string' },
        first_name: { type: 'string' },
        last_name: { type: 'string' },
        avatar: { type: 'string' },
      },
    },
  },
};

function assertSchema(value, schema) {
  expect(value).toBeTruthy();
  if (schema.type === 'object') {
    expect(typeof value).toBe('object');
    (schema.required || []).forEach((key) => {
      expect(value, `missing required key: ${key}`).toHaveProperty(key);
    });
    Object.entries(schema.properties || {}).forEach(([key, propSchema]) => {
      if (value[key] !== undefined && propSchema.type) {
        expect(typeof value[key]).toBe(propSchema.type);
      }
    });
  }
}

test('validate ReqRes user response shape', async ({ request }) => {
  const response = await request.get('https://reqres.in/api/users/2');
  const body = await response.json();
  assertSchema(body, reqResUserSchema);
  expect(body.data.id).toBe(2);
});

test('validate list wrapper has page and data array', async ({ request }) => {
  const response = await request.get('https://reqres.in/api/users?page=1');
  const body = await response.json();
  expect(body.page).toBe(1);
  expect(Array.isArray(body.data)).toBeTruthy();
  expect(body.data.length).toBeGreaterThan(0);
});
