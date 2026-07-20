# API Automation Assignments

## Assignment 1 — REST fundamentals (Beginner)

Write Playwright tests that call JSONPlaceholder:

1. GET `/posts/1` — assert 200, `userId`, `title`
2. POST `/posts` — assert 201
3. DELETE `/posts/1` — assert 200

**Deliverable:** `assignments/rest-basics.spec.js`

---

## Assignment 2 — Status and errors (Beginner)

Using ReqRes:

1. Successful login → 200 + token
2. Login missing password → 400 + error message
3. Unknown route → 404

**Deliverable:** `assignments/status-errors.spec.js`

---

## Assignment 3 — Auth headers (Intermediate)

Create a fixture `authenticatedRequest` that:

1. Logs in via ReqRes
2. Returns `{ request, token }` or extends request with default Authorization header
3. Uses the fixture in two tests

**Deliverable:** `assignments/auth-fixture.spec.js` + fixture file

---

## Assignment 4 — Schema validation (Intermediate)

Define JSON Schema for Fake Store product object. Validate GET `/products/1`.

**Deliverable:** `assignments/product-schema.spec.js` + `schemas/product.schema.json`

---

## Assignment 5 — API chaining (Intermediate)

Chain on JSONPlaceholder:

1. POST new post
2. PATCH title
3. Assert final title in response body

**Deliverable:** `assignments/post-chain.spec.js`

---

## Assignment 6 — UI + mock (Advanced)

On any demo page (or local HTML):

1. `page.route` to mock `/products`
2. Assert UI shows mocked product title

**Deliverable:** `assignments/ui-mock-products.spec.js`

---

## Assignment 7 — Mini suite (Advanced)

Build a 15-test API suite across ReqRes + JSONPlaceholder:

- Tags: `@smoke`, `@regression`
- At least 3 negative tests
- README with how to run

**Deliverable:** `assignments/mini-suite/` folder

---

## Grading rubric

| Criteria | Points |
|----------|--------|
| Correct status assertions | 25 |
| Readable test names | 15 |
| No hard-coded secrets | 15 |
| Reuse/helpers/fixtures | 20 |
| Negative coverage | 25 |

## Homework

Pick two assignments and peer-review a classmate's PR using the rubric.
