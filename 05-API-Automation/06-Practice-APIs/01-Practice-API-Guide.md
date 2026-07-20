# Practice APIs — ReqRes, JSONPlaceholder, Fake Store

## What

Public **practice APIs** provide free REST endpoints for learning and demo tests. This module standardizes on three: **ReqRes**, **JSONPlaceholder**, and **Fake Store API**.

## Why

Real staging APIs require credentials, pollute shared data, or block CI IPs. Practice APIs let you learn CRUD, auth, pagination, and error paths safely.

## When

- Learning HTTP methods and status codes
- Building your first Playwright API suite
- Prototyping fixtures before pointing at your company's API

## Where

| API | Base URL | Auth | Best for |
|-----|----------|------|----------|
| ReqRes | `https://reqres.in/api` | Fake login/token | Pagination, 401/404, register/login |
| JSONPlaceholder | `https://jsonplaceholder.typicode.com` | None | CRUD verbs, nested resources |
| Fake Store | `https://fakestoreapi.com` | Optional JWT login | E-commerce shapes, carts, products |

## Difficulty guide

| Level | API | Exercises |
|-------|-----|-----------|
| Beginner | JSONPlaceholder | GET posts, POST comment, DELETE todo |
| Intermediate | ReqRes | Login token, page=2 list, 400 login negative |
| Intermediate | Fake Store | GET products by category, login JWT |
| Advanced | All three | Chain flows, schema validate, mock UI + real API mix |

## Advantages

- No API key required (ReqRes/Fake Store have optional auth demos)
- Predictable JSON shapes documented online
- Works from Playwright `request` fixture immediately

## Disadvantages

- **Not true persistence** — POST IDs are fake; data resets conceptually
- Rate limits on ReqRes in heavy CI
- Fake Store JWT is demo-only, not production security

## Real-world examples

- ReqRes: interview-style login + list users
- JSONPlaceholder: teach PUT vs PATCH
- Fake Store: product catalog schema validation

## Industry usage

Bootcamps and internal academies use these before learners touch proprietary APIs. Pattern: master public API → swap base URL to staging.

## Best practices

- Namespace test data in titles (`qa-automation-${Date.now()}`)
- Do not rely on POST-created IDs for later GET (use response body)
- Add retry only for known flaky public endpoints, not as default
- Mirror your real API's folder structure (`tests/api/reqres/`)

## Common mistakes

- Treating JSONPlaceholder POST as persisted (it's simulated)
- Hammering ReqRes in parallel workers without backoff
- Copy-pasting Fake Store JWT into production-like security tests

## Practice exercises

1. **ReqRes:** List page 2 users; assert `page` and `total`.
2. **JSONPlaceholder:** CRUD on `/posts` and `/comments`.
3. **Fake Store:** GET `/products/category/electronics`; assert array length > 0.

## Homework

Build one spec file per API with at least 5 tests each (happy + negative).

## Interview questions

1. Why use practice APIs before company staging?
2. Limitations of JSONPlaceholder for DELETE testing?
3. How would you swap base URL for environment promotion?

## Related

- [02-Playwright-API](../02-Playwright-API/README.md)
- [07-Assignments](../07-Assignments/README.md)
