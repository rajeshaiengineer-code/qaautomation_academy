# HTTP Methods for API Testing

## What

HTTP methods (verbs) tell a server **what action** to perform on a resource. The most common REST methods are **GET** (read), **POST** (create), **PUT** (full replace), **PATCH** (partial update), and **DELETE** (remove).

## Why

API tests must use the correct method — sending a GET when the API expects POST returns wrong status codes, wrong side effects, or misleading pass/fail results. Understanding methods is the foundation of contract testing.

## When

- **GET** — fetch lists or single resources; no body side effects expected
- **POST** — create resources, submit forms, trigger actions
- **PUT** — replace an entire resource at a known URL
- **PATCH** — update one or more fields without replacing the whole object
- **DELETE** — remove a resource

## Where

Every REST API your UI calls (login, cart, checkout, admin CRUD) maps to one or more HTTP methods. Playwright's `request` fixture exposes all of them.

## Advantages

- Standardized semantics across languages and frameworks
- Idempotent methods (GET, PUT, DELETE) are safer to retry in tests
- Clear separation between read-only checks and mutating setup/teardown

## Disadvantages

- Not every API follows REST strictly (POST used for reads, RPC-style endpoints)
- Method semantics differ slightly between teams (PUT vs PATCH usage)
- Some gateways block DELETE/PUT in production-like environments

## Syntax

| Method | Typical use | Idempotent | Safe (no side effect) |
|--------|-------------|------------|------------------------|
| GET | Read | Yes | Yes |
| POST | Create / action | No | No |
| PUT | Full replace | Yes | No |
| PATCH | Partial update | Often | No |
| DELETE | Remove | Yes | No |

## Real-world examples

- **GET** `/api/users/42` — verify user profile after UI registration
- **POST** `/api/auth/login` — obtain token before UI test
- **PATCH** `/api/orders/99/status` — mark order shipped via API setup
- **DELETE** `/api/test-data/run-123` — cleanup after parallel run

## Industry usage

QA teams seed data with POST, assert state with GET, update with PATCH, and tear down with DELETE — often in `beforeAll`/`afterAll` hooks while UI tests focus on rendering and user flows.

## Best practices

- Match the method to the API contract, not convenience
- Use GET for assertions; reserve POST/PUT/PATCH/DELETE for setup and teardown
- Document which endpoints are safe to hit against shared staging environments
- Assert response status **and** body for mutating calls

## Common mistakes

- Using GET with a request body (ignored by many clients/servers)
- Assuming POST always returns 201 (some APIs return 200)
- Calling DELETE in shared envs without namespacing test data
- Testing PUT when the product only exposes PATCH

## Practice exercises

1. Call the same JSONPlaceholder resource with GET, PUT, PATCH, and DELETE; record status codes.
2. Write a table mapping SauceDemo/backend endpoints (real or imagined) to HTTP methods.

## Homework

Create a one-page cheat sheet: method, idempotent?, safe?, example endpoint, Playwright call signature.

## Interview questions

1. Difference between PUT and PATCH?
2. Which methods are idempotent?
3. Why should GET not change server state?

## Related lessons

- [02-HTTP-Status-Codes.md](./02-HTTP-Status-Codes.md)
- [02-Playwright-API](../02-Playwright-API/README.md)

## Examples

See [02-Playwright-API/examples/crud-methods.spec.js](../02-Playwright-API/examples/crud-methods.spec.js).
