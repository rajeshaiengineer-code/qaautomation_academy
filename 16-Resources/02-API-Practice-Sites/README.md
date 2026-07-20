# API Practice Sites Catalog

## Status

**Complete**

## Sites

| Site | URL | What | Difficulty | Recommended topics |
|------|-----|------|------------|-------------------|
| **ReqRes** | https://reqres.in | REST users, login, register; realistic status codes | Beginner | HTTP methods, auth, [05-API-Automation](../../05-API-Automation/README.md) |
| **JSONPlaceholder** | https://jsonplaceholder.typicode.com | Posts, comments, todos CRUD (simulated) | Beginner | CRUD chains, JSON assert, cleanup patterns |
| **Fake Store API** | https://fakestoreapi.com | Products, carts, users e-commerce JSON | Beginner–Intermediate | API + UI cross-check with Fake Store / SauceDemo |
| **HTTPBin** | https://httpbin.org | HTTP echo: status, headers, auth | Intermediate | Contract testing, headers, status code matrix |

## How to use

1. Start with JSONPlaceholder for CRUD; ReqRes for auth/status codes.
2. Combine Fake Store API data validation with UI tests where applicable.
3. Use Playwright `APIRequestContext` — see [05-API-Automation](../../05-API-Automation/README.md).

## Related

- [06-API-Cheat-Sheet](../../15-CheatSheets/06-API-Cheat-Sheet.md)
