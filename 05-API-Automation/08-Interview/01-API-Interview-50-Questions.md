# API Automation — 50 Interview Questions

Structured question bank for REST, Playwright API testing, auth, mocking, and CI. Brief answer hints included.

## REST & HTTP (1–12)

1. **What is REST?** — Architectural style using resources, HTTP methods, stateless communication.
2. **Difference between REST and SOAP?** — REST is lightweight JSON/HTTP; SOAP is XML-based with strict contracts.
3. **What is an idempotent HTTP method?** — Same request repeated yields same server state; GET, PUT, DELETE typically idempotent.
4. **PUT vs PATCH?** — PUT replaces entire resource; PATCH updates partial fields.
5. **Safe vs idempotent?** — Safe = no side effects (GET); idempotent = repeated calls same effect (not necessarily safe).
6. **Common 2xx codes in tests?** — 200 OK, 201 Created, 204 No Content.
7. **401 vs 403?** — 401 not authenticated; 403 authenticated but not authorized.
8. **When expect 422?** — Semantic validation failed (field rules) in modern APIs.
9. **What is content negotiation?** — Client Accept header requests JSON vs XML representation.
10. **Query params vs path params?** — `/users/5` path; `/users?page=2` query filter/pagination.
11. **What is HATEOAS?** — Hypermedia links in responses guiding next actions; rarely asserted in QA smoke tests.
12. **Rate limiting signal?** — HTTP 429 Too Many Requests; Retry-After header.

## Playwright API (13–24)

13. **What is APIRequestContext?** — Playwright HTTP client for direct API calls in tests.
14. **`request` fixture vs `page`?** — request = no browser; page = UI automation.
15. **How set baseURL for API tests?** — playwright.config `use.baseURL` or custom fixture context.
16. **How assert status in Playwright?** — `expect(response.status()).toBe(200)` or `response.ok()`.
17. **How send JSON body?** — `request.post(url, { data: { ... } })`.
18. **How pass query parameters?** — `params: { page: 2 }` or embed in URL.
19. **Share cookies with browser?** — Use `context.request` or storage state from UI login.
20. **Where put API-only tests?** — Separate folder e.g. `tests/api/` with own project in config.
21. **Parallel API tests caution?** — Shared data collisions; use unique IDs or isolated tenants.
22. **Debug failing API test?** — Log status, body, trace; use `--debug` or Playwright trace.
23. **TypeScript benefit for API tests?** — Typed response interfaces and schema types.
24. **Dispose custom request context?** — Call `await apiContext.dispose()` when created via `request.newContext()`.

## Auth & Headers (25–32)

25. **Bearer token format?** — Header `Authorization: Bearer <token>`.
26. **Basic auth in Playwright?** — `headers: { Authorization: 'Basic ' + btoa('user:pass') }` or config httpCredentials.
27. **API key placement?** — Prefer header `X-API-Key`; avoid query string (logs expose keys).
28. **OAuth2 in test automation?** — Client credentials or refresh token in global setup; never commit secrets.
29. **storageState for API?** — Load saved cookies/localStorage into context for authenticated requests.
30. **Test expired token?** — Use known invalid token; assert 401 and error schema.
31. **CSRF vs API token?** — CSRF protects cookie sessions; Bearer tokens in SPA/mobile often skip CSRF.
32. **Where store secrets in CI?** — GitHub/GitLab encrypted secrets → process.env.

## Validation & Contract (33–40)

33. **Why schema validation?** — Catches contract drift beyond single-field asserts.
34. **JSON Schema tools with Node?** — ajv, zod, openapi-validator.
35. **Validate pagination contract?** — Assert page, total, data array item schema.
36. **Contract test vs E2E?** — Contract = API shape; E2E = user journey including UI.
37. **OpenAPI usage in QA?** — Generate tests/schemas; diff versions on PR.
38. **Negative test importance?** — Ensures errors are structured, not 500 stack traces.
39. **Assert headers?** — `response.headers()['content-type']`, cache-control for CDN tests.
40. **Response time assertion?** — `Date.now()` around request or Playwright timing; set SLA thresholds.

## Mocking & Strategy (41–50)

41. **When mock APIs in UI tests?** — Unstable/slow third parties or focus UI-only logic.
42. **`page.route` fulfill vs continue?** — fulfill = synthetic response; continue = pass to network.
43. **API chaining example?** — Login → create order → GET order → cancel.
44. **Test data cleanup strategies?** — DELETE in afterAll, dedicated test tenant, time-boxed IDs.
45. **ReqRes limitations?** — Simulated persistence; rate limits.
46. **Hybrid API + UI benefit?** — Fast setup via API, verify rendering via browser.
47. **Flaky API test causes?** — Shared env, rate limits, missing awaits, token expiry.
48. **Separate API project in Playwright config?** — Yes — different timeout, no browser, different grep tags.
49. **Reporting API failures in CI?** — HTML report + attach response body on failure.
50. **API test pyramid placement?** — Many fast contract/API tests; fewer full UI E2E.

## Study tips

- Answer aloud with **status code + example endpoint + Playwright one-liner**.
- Link every answer to a practice API you have automated.
