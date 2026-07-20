# Auth, Headers, and Tokens in API Tests

## What

API authentication proves **who** is calling. Common patterns: **API keys** in headers, **Bearer JWT** tokens, **Basic** auth, and **cookie/session** tokens shared with the browser.

## Why

Most endpoints return 401/403 without valid credentials. Tests must obtain, attach, and refresh tokens the same way production clients do.

## When

- Login flows that return JWT for subsequent calls
- Service-to-service keys in CI (`X-API-Key`)
- Reusing `storageState` from UI login for `context.request`
- Negative tests with missing/expired tokens

## Where

```javascript
await request.get('/api/admin', {
  headers: { Authorization: `Bearer ${token}` },
});
```

Playwright config: `extraHTTPHeaders` for global defaults.

## Advantages

- Headers keep secrets out of URLs (unlike query-string keys)
- Bearer tokens work across stateless microservices
- Storage state reuse aligns UI and API auth

## Disadvantages

- Token expiry causes flaky tests if not refreshed
- Secrets in repo/CI require env vars and secret managers
- OAuth flows need multi-step setup (auth code, refresh)

## Real-world examples

1. POST `/auth/login` → extract `accessToken` → GET `/api/me`
2. Global setup writes `storageState.json` → API project loads it
3. Invalid token → assert 401 and error message schema

## Industry usage

Fixtures named `authenticatedRequest` or `adminApiClient` are standard in enterprise Playwright repos.

## Best practices

- Read tokens from `process.env`, never commit secrets
- Centralize auth in global setup or auth fixture
- Assert 401/403 in dedicated negative tests
- Log token expiry time in debug mode only

## Common mistakes

- Hard-coding JWTs that expire
- Sending `Authorization: Bearer` without the word Bearer
- Using UI login for every test instead of reusing storage state
- Storing passwords in spec files

## Practice exercises

1. Write a fixture that logs in via ReqRes and returns headers for the next call.
2. Test the same endpoint with and without Authorization.

## Homework

Document your app's auth flow as a sequence diagram and implement it in global setup.

## Interview questions

1. How do you pass Bearer tokens in Playwright request?
2. Difference between authentication and authorization?
3. How can storage state help API + UI tests?

## Examples

- [`examples/auth-headers.spec.js`](./examples/auth-headers.spec.js)
