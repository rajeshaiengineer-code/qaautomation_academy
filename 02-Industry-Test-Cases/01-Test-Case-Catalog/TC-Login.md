# Login — TC-001 to TC-010

Module: **Login** · App page: `https://www.saucedemo.com/` (`/index.html`)

See the [field legend](README.md#field-legend-applies-to-every-test-case) before reading these cases. Test data referenced below lives in [02-Test-Data/users.json](../02-Test-Data/users.json).

---

## TC-001 — Successful login with `standard_user`

| Field | Detail |
|---|---|
| **Priority** | Critical |
| **Tags** | `@smoke` `@sanity` `@regression` |
| **Requirement** | REQ-LOGIN-01 — A user with valid, active credentials can authenticate and reach the Products page |
| **Automation Priority** | P0 |
| **Difficulty** | Beginner |

**Why this case** — This is the front door to every other flow in the app. If login breaks, every other suite is blocked, so it is always the first test written and the first one that must pass in CI.

**Preconditions**
- Browser is open, no active session/cookies for saucedemo.com

**Test Data**
- `standard_user` / `secret_sauce` (`02-Test-Data/users.json`)

**Detailed Steps**
1. Navigate to `https://www.saucedemo.com/`
2. Enter `standard_user` in the Username field
3. Enter `secret_sauce` in the Password field
4. Click the **Login** button

**Expected Results**
- Browser navigates to `/inventory.html`
- "Products" header and 6 product cards are visible
- No error banner is present

**Post Conditions**
- Session is authenticated; cart badge shows no count

**Playwright Concepts Covered**
- `page.goto()`, `locator('[data-test="username"]')`, `.fill()`, `.click()`, `expect(page).toHaveURL()`, `expect(locator).toBeVisible()`, `expect(locator).toHaveCount()`

**Interview Questions**
1. How do you assert a successful redirect after a form submission in Playwright?
2. Why is a login smoke test usually the very first automated test in a new suite?
3. What is the risk of using a fixed `waitForTimeout()` here instead of `toHaveURL()`?

---

## TC-002 — Login blocked for `locked_out_user`

| Field | Detail |
|---|---|
| **Priority** | Critical |
| **Tags** | `@smoke` `@negative` `@regression` |
| **Requirement** | REQ-LOGIN-02 — Disabled/locked accounts must never reach authenticated pages |
| **Automation Priority** | P0 |
| **Difficulty** | Beginner |

**Why this case** — Access-control failures are security incidents. This case proves a blocked account is rejected at the front door every time, not just "most of the time."

**Preconditions**
- Browser is open, no active session

**Test Data**
- `locked_out_user` / `secret_sauce`

**Detailed Steps**
1. Navigate to `https://www.saucedemo.com/`
2. Enter `locked_out_user` in Username
3. Enter `secret_sauce` in Password
4. Click **Login**

**Expected Results**
- User stays on `/index.html` (no redirect)
- Error banner reads exactly: `Epic sadface: Sorry, this user has been locked out.`
- Username/password fields get a red outline (`error` class)

**Post Conditions**
- No session created

**Playwright Concepts Covered**
- `expect(locator).toHaveText()`, `expect(page).not.toHaveURL()`, negative assertions, `data-test="error"` locator strategy

**Interview Questions**
1. How would you assert "the user did NOT navigate" reliably in Playwright?
2. Why is exact error-text matching sometimes brittle, and what's the trade-off vs. `toContainText()`?

---

## TC-003 — Login fails with an invalid password

| Field | Detail |
|---|---|
| **Priority** | High |
| **Tags** | `@negative` `@regression` |
| **Requirement** | REQ-LOGIN-03 — Credential pairs that don't match must be rejected with a generic error |
| **Automation Priority** | P1 |
| **Difficulty** | Beginner |

**Why this case** — Verifies the app does not leak which half of the credential pair (username vs. password) was wrong — a common security requirement to avoid helping attackers enumerate valid usernames.

**Preconditions** — Browser open, no session

**Test Data** — `standard_user` / `wrong_password`

**Detailed Steps**
1. Navigate to the login page
2. Enter `standard_user` in Username
3. Enter `wrong_password` in Password
4. Click **Login**

**Expected Results**
- Stays on `/index.html`
- Error banner: `Epic sadface: Username and password do not match any user in this service`

**Post Conditions** — No session created

**Playwright Concepts Covered**
- Data-driven test setup (`test.describe`/parametrized fixtures), locator reuse via Page Object

**Interview Questions**
1. Why should the error message be identical for "wrong password" and "wrong username" cases?
2. How would you parametrize TC-003 and TC-004 into a single data-driven Playwright test?

---

## TC-004 — Login fails with an unregistered username

| Field | Detail |
|---|---|
| **Priority** | High |
| **Tags** | `@negative` `@regression` |
| **Requirement** | REQ-LOGIN-03 |
| **Automation Priority** | P1 |
| **Difficulty** | Beginner |

**Why this case** — Same requirement as TC-003, from the opposite angle: an unknown username must fail the same way as a known username with a bad password.

**Preconditions** — Browser open, no session

**Test Data** — `not_a_real_user` / `secret_sauce`

**Detailed Steps**
1. Navigate to the login page
2. Enter `not_a_real_user` in Username
3. Enter `secret_sauce` in Password
4. Click **Login**

**Expected Results**
- Stays on `/index.html`
- Error banner: `Epic sadface: Username and password do not match any user in this service`

**Post Conditions** — No session created

**Playwright Concepts Covered**
- `expect(locator).toHaveText()`, reusing a shared `login()` helper across negative cases

**Interview Questions**
1. How do you avoid duplicating the same 4 steps across TC-002–TC-007 in your automation code?

---

## TC-005 — Login fails when username is empty

| Field | Detail |
|---|---|
| **Priority** | Medium |
| **Tags** | `@negative` `@regression` |
| **Requirement** | REQ-LOGIN-04 — Required-field validation on the login form |
| **Automation Priority** | P1 |
| **Difficulty** | Beginner |

**Why this case** — Confirms client/server-side required-field validation exists before credentials are ever checked, and that it fires on the correct field first.

**Preconditions** — Browser open, no session

**Test Data** — username: `""`, password: `secret_sauce`

**Detailed Steps**
1. Navigate to the login page
2. Leave Username empty
3. Enter `secret_sauce` in Password
4. Click **Login**

**Expected Results**
- Error banner: `Epic sadface: Username is required`

**Post Conditions** — No session created

**Playwright Concepts Covered**
- `.fill('')` vs. leaving a field untouched, boundary/required-field validation testing

**Interview Questions**
1. Why test "empty field" separately from "wrong value" even though both are negative tests?

---

## TC-006 — Login fails when password is empty

| Field | Detail |
|---|---|
| **Priority** | Medium |
| **Tags** | `@negative` `@regression` |
| **Requirement** | REQ-LOGIN-04 |
| **Automation Priority** | P1 |
| **Difficulty** | Beginner |

**Why this case** — Mirrors TC-005 for the password field; validation order (username checked before password) is itself a testable, documented behavior.

**Preconditions** — Browser open, no session

**Test Data** — username: `standard_user`, password: `""`

**Detailed Steps**
1. Navigate to the login page
2. Enter `standard_user` in Username
3. Leave Password empty
4. Click **Login**

**Expected Results**
- Error banner: `Epic sadface: Password is required`

**Post Conditions** — No session created

**Playwright Concepts Covered**
- Same as TC-005; good candidate for a single parametrized test together with TC-005/TC-007

**Interview Questions**
1. What would you assert if the product changed and started validating password first?

---

## TC-007 — Login fails when both fields are empty

| Field | Detail |
|---|---|
| **Priority** | Medium |
| **Tags** | `@negative` `@regression` |
| **Requirement** | REQ-LOGIN-04 |
| **Automation Priority** | P1 |
| **Difficulty** | Beginner |

**Why this case** — Proves the field-validation precedence: when both are missing, the username check must win, confirming a single, predictable order of validation.

**Preconditions** — Browser open, no session

**Test Data** — username: `""`, password: `""`

**Detailed Steps**
1. Navigate to the login page
2. Leave both fields empty
3. Click **Login**

**Expected Results**
- Error banner: `Epic sadface: Username is required` (not the password message)

**Post Conditions** — No session created

**Playwright Concepts Covered**
- Assertion precedence testing, table-driven tests (`for (const c of cases) { test(...) }`)

**Interview Questions**
1. Why is "which error wins when multiple fields are invalid" worth its own test case?

---

## TC-008 — Login succeeds for `problem_user` despite known UI bugs

| Field | Detail |
|---|---|
| **Priority** | Medium |
| **Tags** | `@regression` |
| **Requirement** | REQ-LOGIN-01 (extended to known-defect accounts) |
| **Automation Priority** | P2 |
| **Difficulty** | Intermediate |

**Why this case** — SauceDemo intentionally ships a "buggy" persona so learners practice separating *authentication* correctness from *downstream UI* defects (covered separately in TC-016). Login itself must still succeed.

**Preconditions** — Browser open, no session

**Test Data** — `problem_user` / `secret_sauce`

**Detailed Steps**
1. Navigate to the login page
2. Enter `problem_user` / `secret_sauce`
3. Click **Login**

**Expected Results**
- Redirects to `/inventory.html`
- No error banner (login itself is not affected by this persona's bugs)

**Post Conditions** — Session authenticated as `problem_user` (carry this session into TC-016)

**Playwright Concepts Covered**
- Test isolation, using distinct "bug persona" fixtures, scoping assertions to the feature under test

**Interview Questions**
1. Why keep "login succeeds" and "images are broken" as two separate test cases instead of one big test?

---

## TC-009 — Login succeeds for `performance_glitch_user` with a delayed response

| Field | Detail |
|---|---|
| **Priority** | Medium |
| **Tags** | `@regression` |
| **Requirement** | REQ-LOGIN-05 — App must eventually authenticate even under backend latency, without timing out prematurely |
| **Automation Priority** | P2 |
| **Difficulty** | Intermediate |

**Why this case** — Teaches the difference between a fixed sleep and a real wait: this account intentionally adds several seconds of delay after submit, so a naive test with a short timeout will flake.

**Preconditions** — Browser open, no session

**Test Data** — `performance_glitch_user` / `secret_sauce`

**Detailed Steps**
1. Navigate to the login page
2. Enter `performance_glitch_user` / `secret_sauce`
3. Click **Login**
4. Wait for navigation (do not use a fixed sleep)

**Expected Results**
- Eventually redirects to `/inventory.html` (allow extra time, e.g. `expect(...).toHaveURL(url, { timeout: 10000 })`)
- Products render correctly once loaded

**Post Conditions** — Session authenticated

**Playwright Concepts Covered**
- Custom assertion timeouts, auto-waiting vs. `waitForTimeout` anti-pattern, `page.waitForURL()`

**Interview Questions**
1. Why is `waitForTimeout(5000)` considered an anti-pattern here, and what should be used instead?
2. How do you increase a timeout for a single assertion without changing the global config?

---

## TC-010 — Login succeeds for `error_user` and `visual_user` (data-driven)

| Field | Detail |
|---|---|
| **Priority** | Low |
| **Tags** | `@regression` |
| **Requirement** | REQ-LOGIN-01 (extended to remaining known personas) |
| **Automation Priority** | P2 |
| **Difficulty** | Intermediate |

**Why this case** — Rather than writing two nearly-identical tests, this case is deliberately written as one data-driven case: it documents that *every* seeded account can authenticate, while their specific downstream defects are tested elsewhere (checkout issues for `error_user`, visual diffs for `visual_user` in TC-049).

**Preconditions** — Browser open, no session

**Test Data**

| username | password |
|---|---|
| `error_user` | `secret_sauce` |
| `visual_user` | `secret_sauce` |

**Detailed Steps** (repeat for each row of Test Data)
1. Navigate to the login page
2. Enter the row's username/password
3. Click **Login**

**Expected Results**
- Each row redirects to `/inventory.html` with no login error

**Post Conditions** — No lingering session (log out or reset context between rows)

**Playwright Concepts Covered**
- `for (const user of users) { test(\`login as ${user}\`, ...) }`, fixture-based parametrization, test isolation per data row

**Interview Questions**
1. What's the trade-off between one parametrized test with many rows vs. many small individual tests?
2. How do you keep test reports readable when a single `test()` block runs a loop internally vs. using `test.describe.parallel` with generated cases?

---

## Navigation

- **Back to catalog:** [00-INDEX.md](00-INDEX.md) · [README.md](README.md)
- **Next module:** [TC-Inventory.md](TC-Inventory.md)
