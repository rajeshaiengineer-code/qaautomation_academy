# API Testing Cheat Sheet (Printable)

> Print-friendly one-page reference. Link to module for depth.

**Full module:** [05-API-Automation](../../05-API-Automation/README.md)

## HTTP methods
| Method | Use |
|--------|-----|
| GET | Read |
| POST | Create |
| PUT/PATCH | Update |
| DELETE | Remove |

## Status codes
- 2xx success · 400 bad request · 401 unauth · 403 forbidden · 404 not found · 500 server

## Playwright APIRequestContext
```javascript
const res = await request.get('/users/1');
expect(res.ok()).toBeTruthy();
const body = await res.json();
```

## Headers
`Authorization: Bearer <token>` · `Content-Type: application/json`

## Assert
Status · JSON fields · headers · response time threshold

## Practice APIs
[ReqRes](https://reqres.in) · [JSONPlaceholder](https://jsonplaceholder.typicode.com) · [Fake Store API](https://fakestoreapi.com)

## Patterns
Create → GET → DELETE cleanup · negative missing fields · boundary values
