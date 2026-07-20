# Day 08 — Network Interception and API Testing

## Learning objectives

- Observe network traffic with `page.on('request'/'response')`
- Intercept and modify requests/responses with `page.route()`
- Mock an API response entirely to test UI states that are hard to reproduce (errors, empty states)
- Make direct API calls with `request` / `APIRequestContext`, independent of the browser

## Estimated time

5–6 hours

## Theory

Playwright sits between the browser and the network, so it can **observe** every request/response and **intercept** any of them with `page.route(urlPattern, handler)`. This unlocks test scenarios that are difficult or impossible to trigger from the real backend: simulating a 500 error, an empty list, or a slow response.

Playwright also ships a browser-independent HTTP client, `request` (an `APIRequestContext`), useful for pure API tests or for seeding/verifying state faster than driving the UI.

SauceDemo is a static demo app with no real backend API to intercept, so today's interception practice targets its **static asset requests** (to prove the mechanism) plus a public practice API (`https://reqres.in` or similar) for the API-testing half — deeper API automation returns in the dedicated [05-API-Automation](../../05-API-Automation/README.md) module later in the course.

```mermaid
flowchart LR
  page[Page] -- request --> route[page.route_handler]
  route -->|fulfill| mocked[Mocked_Response]
  route -->|continue| real[Real_Network]
  route -->|abort| blocked[Blocked_Request]
```

## Practical Session

1. Log all network requests during login:

   ```javascript
   const { test, expect } = require('@playwright/test');

   test('log all requests during page load', async ({ page }) => {
     const requests = [];
     page.on('request', (req) => requests.push(req.url()));

     await page.goto('/');
     expect(requests.some((u) => u.includes('saucedemo.com'))).toBeTruthy();
   });
   ```

2. Block all image requests to speed up a run and prove the app still functions:

   ```javascript
   test('block images and still log in successfully', async ({ page }) => {
     await page.route('**/*.{png,jpg,jpeg,svg}', (route) => route.abort());

     await page.goto('/');
     await page.getByPlaceholder('Username').fill('standard_user');
     await page.getByPlaceholder('Password').fill('secret_sauce');
     await page.getByRole('button', { name: 'Login' }).click();
     await expect(page.locator('.title')).toHaveText('Products');
   });
   ```

3. Mock a JSON response for a practice API and assert the UI-independent API call directly using `request`:

   ```javascript
   test('direct API call using request fixture', async ({ request }) => {
     const response = await request.get('https://reqres.in/api/users/2');
     expect(response.ok()).toBeTruthy();

     const body = await response.json();
     expect(body.data.id).toBe(2);
   });
   ```

4. Demonstrate `route.fulfill()` to fake a response on a route (using the practice API's pattern) so a UI could react to fake data, documenting in comments how this would apply to a real backend-driven page.

## Revision

- `page.on()` (observe only) vs `page.route()` (intercept and control)
- `route.continue()`, `route.fulfill()`, `route.abort()` — the three outcomes
- `request` fixture for pure API calls, independent of any page

## Homework

Write a test that intercepts requests to any `.css` file and aborts them, then assert the page still shows the expected text content (proving functional correctness is independent of styling) — note visually the page would look broken even though the test passes.

## Mini Project

Build a small "API health check" spec using the `request` fixture that hits 3 endpoints of a public practice API (e.g., reqres.in `/api/users`, `/api/users/2`, `/api/unknown/23`) and asserts status codes and key JSON fields for each, independent of any browser page.

## Interview Questions

1. What is the difference between `page.on('request', ...)` and `page.route(...)`?
2. What are the three things a route handler can do with a request (continue/fulfill/abort)?
3. Why would you mock a network response instead of relying on a real backend in a test?
4. What is the `request` fixture and how is it different from `page`?
5. Give a real scenario where blocking or mocking network calls made a test more reliable.

## Common Mistakes

- Intercepting a route pattern too broadly (e.g., `**/*`) and accidentally blocking requests the page needs to function
- Forgetting to call `route.continue()` in a handler that doesn't need to change anything, silently hanging the request
- Mocking so much of the network that the test no longer proves anything about the real integration
- Not resetting/removing routes between tests, causing interference across the suite

## Best Practices

- Scope route patterns as narrowly as possible (specific path/host, not `**/*`)
- Use mocking for edge cases hard to reproduce for real (errors, empty states, rate limits) — not to replace real integration tests entirely
- Prefer the `request` fixture for pure API assertions instead of driving a browser just to call an API
- Log intercepted URLs during debugging, then remove the noisy logging before committing

## Real-world Examples

Testing "what does the UI show when the backend returns a 500" is nearly impossible without mocking — this is the #1 real-world reason teams reach for `page.route()`.

## Playwright mapping

Today's `request` fixture and route interception directly extend into the dedicated [08-Network-API](../08-Network-API/README.md) concept folder and the full [API Automation](../../05-API-Automation/README.md) module later in the course.

## Resources

- https://playwright.dev/docs/network
- https://playwright.dev/docs/api/class-route
- [../08-Network-API/](../08-Network-API/README.md)

## Related lessons

- Concept folder: [../08-Network-API/](../08-Network-API/README.md)

## Expected Outcome

You can observe, block, and mock network traffic in a Playwright test, and make independent API assertions using the `request` fixture.

## Daily Checklist

- [ ] Request logging test passing
- [ ] Image-blocking test passing
- [ ] Direct API `request` test passing
- [ ] Homework CSS-blocking test passing
- [ ] Mini project 3-endpoint API health check passing
- [ ] Interview questions answered aloud
