# E2E / Regression — TC-048 to TC-050

Module: **E2E / Regression**

---

## TC-048 — E2E login → add items → checkout → confirmation

| Field | Detail |
|---|---|
| **Priority** | Critical |
| **Tags** | `@smoke` `@e2e` |
| **Requirement** | REQ-E2E-01 |
| **Automation Priority** | P0 |
| **Difficulty** | Intermediate |

**Why this case** — Single vertical slice proving revenue path works.

**Preconditions**
- Clean browser

**Test Data**
standard_user + 2 products + valid checkout

**Detailed Steps**
1. Login
2. Add 2 products
3. Cart
4. Checkout info
5. Overview
6. Finish

**Expected Results**
- Confirmation page shown; thank-you message visible

**Post Conditions**
- Completed order

**Playwright Concepts Covered**
full journey, tags @smoke

**Interview Questions**
1. How do you keep e2e stable yet meaningful?

---

## TC-049 — E2E regression full catalog journey with sorting details and visual_user

| Field | Detail |
|---|---|
| **Priority** | High |
| **Tags** | `@regression` `@e2e` |
| **Requirement** | REQ-E2E-02 |
| **Automation Priority** | P1 |
| **Difficulty** | Advanced |

**Why this case** — Broader regression including sort/details/visual user.

**Preconditions**
- visual_user

**Test Data**
sort + details + purchase

**Detailed Steps**
1. Login visual_user
2. Sort
3. Open details
4. Add
5. Checkout complete

**Expected Results**
- Journey completes; note visual diffs if screenshotting

**Post Conditions**
- Complete

**Playwright Concepts Covered**
visual + functional blend

**Interview Questions**
1. When do you add visual snapshots to e2e?

---

## TC-050 — E2E negative-to-positive locked user blocked then standard user completes a purchase

| Field | Detail |
|---|---|
| **Priority** | High |
| **Tags** | `@regression` `@e2e` `@negative` |
| **Requirement** | REQ-E2E-03 |
| **Automation Priority** | P1 |
| **Difficulty** | Advanced |

**Why this case** — Proves recovery after negative auth attempt in one story.

**Preconditions**
- Fresh context

**Test Data**
locked_out_user then standard_user

**Detailed Steps**
1. Attempt locked login (expect fail)
2. Login standard_user
3. Complete purchase

**Expected Results**
- Locked blocked; standard purchase succeeds

**Post Conditions**
- Order complete

**Playwright Concepts Covered**
multi-user same test optional split

**Interview Questions**
1. One test vs two tests for negative-then-positive?

---
