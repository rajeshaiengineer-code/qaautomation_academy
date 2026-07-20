# Route Interception and Mocking

## What

`page.route(urlPattern, handler)` intercepts matching network requests before they reach the network, letting a test `continue()`, `fulfill()` (fake a response), or `abort()` them.

## Why

Some UI states (server errors, empty lists, rate limiting, slow responses) are difficult or impossible to trigger reliably against a real backend. Mocking the network lets you test exactly those states deterministically.

## When

Use interception for: simulating error responses, testing loading/empty states, speeding up runs by blocking non-essential assets (images/fonts), or isolating UI tests from a flaky/shared backend.

## Where

Used from [Day 08](../01-Roadmap/Day-08-Network-Interception-and-API.md) onward, and central to the full [API Automation module](../../05-API-Automation/README.md) later in the academy.

## Advantages

- Enables deterministic testing of hard-to-reproduce backend states
- Can speed up runs by blocking unnecessary assets
- Fully within Playwright, no separate proxy tool required

## Disadvantages

- Over-mocking reduces confidence that the real integration actually works
- Route patterns that are too broad can accidentally break the page's real functionality

## Syntax

```javascript
await page.route('**/*.{png,jpg,jpeg,svg}', (route) => route.abort());

await page.route('**/api/users/2', (route) =>
  route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ data: { id: 2, first_name: 'Mocked' } }),
  })
);

await page.route('**/api/flaky-endpoint', (route) => route.continue());
```

## Example

```javascript
const { test, expect } = require('@playwright/test');

test('block image requests and confirm the app still functions', async ({ page }) => {
  await page.route('**/*.{png,jpg,jpeg,svg}', (route) => route.abort());

  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.locator('.title')).toHaveText('Products');
});

test('mock a JSON API response for a practice endpoint', async ({ page }) => {
  await page.route('**/api/users/2', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ data: { id: 2, first_name: 'Mocked', last_name: 'User' } }),
    })
  );

  const response = await page.request.get('https://reqres.in/api/users/2');
  const body = await response.json();
  expect(body.data.first_name).toBe('Mocked');
});
```

## TypeScript equivalent

```typescript
await page.route('**/*.{png,jpg,jpeg,svg}', (route) => route.abort());
```

## Real-world example

Testing "what does the checkout page show when the payment API returns a 500" is a canonical real-world reason to reach for `route.fulfill()` with a fake error response.

## Industry usage

Frontend and full-stack teams commonly mock third-party API dependencies (payment gateways, shipping calculators) in Playwright tests to keep suites fast and independent of external service uptime.

## Best practices

- Scope route patterns as narrowly as possible (exact path/host)
- Reserve mocking for edge cases hard to reproduce for real — keep some tests fully integrated
- Remove or scope routes appropriately between tests to avoid cross-test interference
- Always call `route.continue()`, `route.fulfill()`, or `route.abort()` — never leave a route handler that does nothing

## Common mistakes

- Using an overly broad pattern (`**/*`) that blocks requests the page actually needs
- Forgetting to resolve the route (no `continue`/`fulfill`/`abort` call), hanging the request
- Mocking so much of the app that tests no longer prove anything about real integration
- Not resetting routes between tests within the same file, causing interference

## Screenshot placeholder

`assets/route-fulfill-vs-abort.png` — diagram of the three route outcomes.

## Playwright mapping

This lesson is the direct foundation for [02-APIRequestContext-Basics.md](./02-APIRequestContext-Basics.md) and the full [API Automation module](../../05-API-Automation/README.md).

## Practice exercises

1. Mock a 500 error for a practice API endpoint and assert your handling logic (or documented expected behavior) responds correctly.
2. Block all `.css` requests and confirm functional assertions still pass despite the broken visual styling.

## Interview questions

1. What are the three outcomes a route handler can produce for an intercepted request?
2. Give a real scenario where mocking a network response was necessary to test a specific UI state.
3. What's the risk of over-mocking a test suite's network layer?

## Related lessons

- [02-APIRequestContext-Basics.md](./02-APIRequestContext-Basics.md)
- [Day 08 — Network Interception and API](../01-Roadmap/Day-08-Network-Interception-and-API.md)
- [05-API-Automation](../../05-API-Automation/README.md)

## Examples

- [`examples/route-interception.spec.js`](./examples/route-interception.spec.js)
