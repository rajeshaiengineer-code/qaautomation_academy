# APIRequestContext Basics

## What

The `request` fixture (an `APIRequestContext`) — Playwright's built-in, browser-independent HTTP client for making direct API calls (`get`, `post`, `put`, `delete`) inside a test.

## Why

Not every check needs a browser. Seeding test data, verifying a backend state, or writing pure API tests is faster and more reliable through direct HTTP calls than by driving the UI to indirectly check the same thing.

## When

Use `request` for: pure API test coverage, seeding/cleaning up data before/after a UI test, or quickly asserting backend state without paying for a full page load.

## Where

Used from [Day 08](../01-Roadmap/Day-08-Network-Interception-and-API.md) onward; deep API testing continues in the dedicated [API Automation module](../../05-API-Automation/README.md).

## Advantages

- Much faster than driving a browser for the same check
- Works even in tests that never open a page at all
- Shares cookies/auth with the current `BrowserContext` if used via `context.request` (or the `request` fixture separately for standalone calls)

## Disadvantages

- Doesn't replace UI testing — a passing API call says nothing about whether the frontend renders it correctly
- Requires understanding of the API's contract (endpoints, auth, payload shape) separately from the UI

## Syntax

```javascript
test('direct API call', async ({ request }) => {
  const response = await request.get('https://reqres.in/api/users/2');
  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.data.id).toBe(2);
});

test('POST with a JSON body', async ({ request }) => {
  const response = await request.post('https://reqres.in/api/users', {
    data: { name: 'Jane', job: 'QA Engineer' },
  });
  expect(response.status()).toBe(201);
});
```

## Example

```javascript
const { test, expect } = require('@playwright/test');

test('API health check across three endpoints', async ({ request }) => {
  const getUser = await request.get('https://reqres.in/api/users/2');
  expect(getUser.ok()).toBeTruthy();
  const getUserBody = await getUser.json();
  expect(getUserBody.data.id).toBe(2);

  const listUsers = await request.get('https://reqres.in/api/users?page=2');
  expect(listUsers.ok()).toBeTruthy();

  const notFound = await request.get('https://reqres.in/api/unknown/23');
  expect(notFound.status()).toBe(404);
});
```

## TypeScript equivalent

```typescript
test('direct API call', async ({ request }) => {
  const response = await request.get('https://reqres.in/api/users/2');
  expect(response.ok()).toBeTruthy();
});
```

## Real-world example

Teams commonly use `request` to create a test user via API before a UI test runs, then clean it up via API afterward in `afterEach` — avoiding slow UI-based setup/teardown.

## Industry usage

This pattern (API-based setup + UI-based verification) is standard in modern hybrid E2E suites, and is the entry point to the full REST/API automation module later in this academy.

## Best practices

- Use `request` for setup/teardown and pure API coverage; keep UI tests for what only a browser can verify
- Assert both `status()`/`ok()` and the response body shape, not just one or the other
- Reuse a shared `baseURL` for API calls the same way you do for `page.goto()`
- Keep API-only tests in clearly separate files/folders from UI tests for clarity

## Common mistakes

- Using `request` calls to *replace* UI tests entirely, losing coverage of what the user actually sees
- Not checking `response.ok()`/status before parsing the body, causing confusing failures on error responses
- Mixing API-only tests into UI spec files without clear naming/organization
- Assuming `request` automatically shares the browser context's cookies unless explicitly wired via `context.request`

## Screenshot placeholder

`assets/api-request-context-flow.png` — diagram of `request` fixture calling an API independently of any page.

## Playwright mapping

This lesson is the entry point to the full [API Automation module](../../05-API-Automation/README.md), which covers REST fundamentals, auth headers, schema validation, and mocking/chaining in depth.

## Practice exercises

1. Write an API health check hitting 3 endpoints of a public practice API and asserting status + key fields.
2. Use `request` to seed a resource, then assert its existence via a second `get` call.

## Interview questions

1. What is the `request` fixture and how does it differ from `page`?
2. Give a real scenario for using API calls to set up state before a UI test.
3. Why doesn't a passing API test guarantee the UI is correct?

## Related lessons

- [01-Route-Interception-and-Mocking.md](./01-Route-Interception-and-Mocking.md)
- [Day 08 — Network Interception and API](../01-Roadmap/Day-08-Network-Interception-and-API.md)
- [05-API-Automation](../../05-API-Automation/README.md)

## Examples

- [`examples/api-request-context.spec.js`](./examples/api-request-context.spec.js)
