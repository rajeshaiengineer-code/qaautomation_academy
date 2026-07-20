# HTTP Status Codes for QA

## What

HTTP status codes are three-digit numbers grouped by class: **1xx** informational, **2xx** success, **3xx** redirect, **4xx** client error, **5xx** server error. They tell you whether a request succeeded and **why** it failed.

## Why

Assertions on status codes are the fastest signal in API tests. A 200 with an error payload still fails user flows; a 401 tells you auth broke before you debug JSON fields.

## When

- Assert **2xx** on happy-path API calls
- Assert **4xx** on negative tests (invalid input, missing auth)
- Monitor **5xx** in smoke tests as environment health checks
- Follow **3xx** Location headers when testing redirect chains (less common in pure API tests)

## Where

Playwright: `response.status()`, `response.ok()` (true for 200–299). Also visible in browser DevTools Network tab during UI debugging.

## Advantages

- Universal contract between client and server
- Enables concise test assertions before parsing bodies
- Clear categorization for test reporting (client vs server failure)

## Disadvantages

- Same code can mean different things per API (404 vs 400 for "not found")
- APIs sometimes misuse codes (500 for validation errors)
- `ok()` alone hides which 2xx you got (200 vs 204)

## Common codes for QA

| Code | Meaning | Typical test use |
|------|---------|-------------------|
| 200 | OK | GET/PUT/PATCH success |
| 201 | Created | POST created resource |
| 204 | No Content | DELETE success, empty body |
| 400 | Bad Request | Invalid payload negative test |
| 401 | Unauthorized | Missing/invalid token |
| 403 | Forbidden | Valid token, insufficient role |
| 404 | Not Found | Wrong ID or route |
| 409 | Conflict | Duplicate resource |
| 422 | Unprocessable | Validation errors (common in modern APIs) |
| 429 | Too Many Requests | Rate limit handling |
| 500 | Internal Server Error | Environment/deployment issue |
| 503 | Service Unavailable | Maintenance / overload |

## Real-world examples

- Login with wrong password → **401**
- Fetch deleted order → **404**
- Admin-only endpoint as standard user → **403**
- Submit form missing required field → **400** or **422**

## Industry usage

CI smoke suites often fail fast on any **5xx**. Contract tests assert exact codes per endpoint. Negative test suites systematically cover **4xx** branches.

## Best practices

- Assert explicit expected code, not only `ok()`
- For error responses, assert error body shape (message, code, field errors)
- Log response body on unexpected 5xx in CI artifacts
- Map product requirements to expected codes in test case docs

## Common mistakes

- Treating any 2xx as pass without checking body
- Ignoring 401/403 differences (auth vs authorization)
- Not testing negative paths (only happy 200)
- Hard-coding 404 when API returns 400 for invalid IDs

## Practice exercises

1. Hit ReqRes `/api/users/999` — note status and body.
2. POST invalid JSON to a practice API; capture 4xx response structure.

## Homework

Build a status-code decision flowchart (Mermaid) for your team's API error handling.

## Interview questions

1. Difference between 401 and 403?
2. When is 204 preferred over 200?
3. What does `response.ok()` check in Playwright?

## Related lessons

- [01-HTTP-Methods.md](./01-HTTP-Methods.md)
- [04-Schema-Validation](../04-Schema-Validation/README.md)

## Examples

See [02-Playwright-API/examples/status-codes.spec.js](../02-Playwright-API/examples/status-codes.spec.js).
