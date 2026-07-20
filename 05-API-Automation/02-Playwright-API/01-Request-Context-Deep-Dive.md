# Playwright APIRequestContext — Deep Dive

## What

`APIRequestContext` is Playwright's standalone HTTP client, exposed as the **`request`** test fixture or via `context.request`. It supports GET/POST/PUT/PATCH/DELETE, headers, JSON bodies, multipart, and storage state.

## Why

Run fast, reliable API tests in the same runner as UI tests — shared config, reporters, and CI — without Postman or a separate framework for every check.

## When

- Pure API test suites
- Seed/cleanup data around UI tests
- Contract checks before deploying frontend
- Chaining calls (login → create → fetch)

## Where

```javascript
test('example', async ({ request }) => { ... });
// or
const response = await context.request.get('/api/me');
```

Configure `baseURL` in `playwright.config.js` so paths are relative.

## Advantages

- Same `@playwright/test` runner, tags, parallelization, traces
- Automatic cookie/storage sharing when using `context.request`
- Built-in JSON helpers: `response.json()`, `request.post(url, { data })`

## Disadvantages

- Not a full API platform (no collection UI like Postman)
- Advanced auth flows may need custom fixtures
- Rate-limited public APIs can flake in CI

## Syntax

```javascript
const { test, expect } = require('@playwright/test');

test('GET with baseURL', async ({ request }) => {
  const res = await request.get('/api/users/1');
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body).toHaveProperty('id');
});

test('POST JSON', async ({ request }) => {
  const res = await request.post('/api/users', {
    headers: { 'Content-Type': 'application/json' },
    data: { name: 'QA', role: 'engineer' },
  });
  expect(res.status()).toBe(201);
});
```

## Real-world examples

Hybrid suite: POST creates user via API, UI test logs in as that user, DELETE removes user in `afterAll`.

## Industry usage

Standard in Playwright-first teams replacing RestAssured/axios-only suites for greenfield projects.

## Best practices

- Set `baseURL` and shared headers in config or fixtures
- Wrap repeated calls in helper functions or fixtures
- Store tokens in env or storage state, not hard-coded in specs
- Separate `tests/api/` from `tests/ui/` folders

## Common mistakes

- Forgetting `await` on async request calls
- Parsing JSON before checking status
- Using absolute URLs everywhere instead of `baseURL`
- Not disposing custom `request.newContext()` instances

## Practice exercises

1. Refactor three duplicate GET calls into a `apiClient` helper.
2. Add a fixture that returns an authenticated `request` context.

## Homework

Convert one manual Postman collection (5 requests) into Playwright API specs.

## Interview questions

1. `request` fixture vs `context.request` — when to use each?
2. How do you set a global base URL for API tests?
3. How would you share auth between API and UI tests?

## Related lessons

- [01-Playwright-Mastery — APIRequestContext Basics](../../01-Playwright-Mastery/08-Network-API/02-APIRequestContext-Basics.md)
- [03-Auth-Headers](../03-Auth-Headers/README.md)

## Examples

- [`examples/crud-methods.spec.js`](./examples/crud-methods.spec.js)
- [`examples/status-codes.spec.js`](./examples/status-codes.spec.js)
- [`examples/request-fixture-patterns.spec.js`](./examples/request-fixture-patterns.spec.js)
