# Mocking and API Chaining

## What

**Mocking** replaces real HTTP responses (via Playwright `route` on page or stub servers) so tests are deterministic. **Chaining** sequences API calls where each step uses output from the previous (login → create → get → delete).

## Why

Third-party APIs rate-limit, change data, or flake in CI. Chaining models real user journeys at the API layer and catches integration bugs early.

## When

- Mock slow or paid external APIs during UI tests
- Chain: authenticate, create resource, assert via GET, cleanup DELETE
- Stub error responses (500, 429) without breaking production services

## Where

- UI mocking: `page.route('**/api/**', route => route.fulfill({...}))`
- API-only: use practice APIs or local mock server
- Chaining: single test with multiple `await request.*` calls

## Advantages

- Deterministic tests regardless of external API state
- Faster UI tests when backend is stubbed
- Chaining mirrors production client behavior

## Disadvantages

- Mocks can drift from real API contract
- Over-mocking hides true integration issues
- Complex chains are hard to debug without logging

## Real-world examples

1. Stub product search JSON while testing cart UI
2. Chain ReqRes register → login → list users
3. Fulfill 503 on health endpoint to test error banner

## Industry usage

Hybrid teams mock at UI boundary for E2E speed, run unmocked contract tests nightly.

## Best practices

- Keep mock payloads in `fixtures/` JSON files
- Name chained tests by business flow (`checkout-api-chain`)
- Log intermediate IDs in test output on failure
- Run a subset of tests against real APIs in staging

## Common mistakes

- Mocking URL patterns too broad (breaks unrelated calls)
- Forgetting to `route.continue()` when partially mocking
- Chains without cleanup leaving test data behind

## Practice exercises

1. Chain POST + GET on JSONPlaceholder posts.
2. Mock a 404 product response in a UI test and assert empty state.

## Homework

Implement a three-step chain with explicit cleanup in `afterAll`.

## Interview questions

1. When mock vs hit real API?
2. How does `page.route` differ from `request` mocking?
3. How do you debug a failing API chain?

## Examples

- [`examples/api-chaining.spec.js`](./examples/api-chaining.spec.js)
- [`examples/route-mock-ui.spec.js`](./examples/route-mock-ui.spec.js)
