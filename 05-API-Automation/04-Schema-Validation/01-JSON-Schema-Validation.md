# JSON Schema Validation in API Tests

## What

**JSON Schema** describes the expected shape of a response: required fields, types, enums, nested objects, and arrays. Validating responses against a schema catches contract breaks before UI tests fail mysteriously.

## Why

Asserting one field (`body.id === 2`) misses renamed fields, type changes, or missing arrays. Schema validation documents and enforces the full contract.

## When

- Contract tests on critical endpoints (login, checkout, search)
- After API version upgrades
- When frontend and backend teams share OpenAPI/JSON Schema artifacts

## Where

Use libraries like **ajv** alongside Playwright:

```javascript
const Ajv = require('ajv');
const ajv = new Ajv();
const validate = ajv.compile(userSchema);
expect(validate(body)).toBeTruthy();
```

## Advantages

- One schema validates hundreds of fields
- Reusable across tests and services
- Clear failure messages when `additionalProperties: false`

## Disadvantages

- Schema maintenance overhead
- Over-strict schemas break on harmless new fields
- ajv adds a dependency

## Real-world examples

Validate user profile schema after GET `/users/me`. Validate error response schema on 422 validation failures.

## Industry usage

Teams generate schemas from OpenAPI specs or maintain `schemas/` folder in the test repo.

## Best practices

- Start with required fields + types; tighten gradually
- Version schemas (`user.v1.schema.json`)
- Validate error bodies separately from success bodies
- Fail with `validate.errors` logged in CI

## Common mistakes

- Duplicating schema logic in every test as manual expects
- Not validating array item shapes
- Ignoring optional vs required distinction

## Practice exercises

1. Write a schema for ReqRes user object; validate GET `/users/2`.
2. Add a test that fails when a required field is removed from mock data.

## Homework

Create schemas for login success and login error responses.

## Interview questions

1. Why schema validation vs individual assertions?
2. How would you validate a paginated list response?
3. What is `additionalProperties` in JSON Schema?

## Examples

- [`examples/schema-validation.spec.js`](./examples/schema-validation.spec.js)
