# Inventory — TC-011 to TC-016

Module: **Inventory** · `/inventory.html`

Test data: [products.json](../02-Test-Data/products.json), [users.json](../02-Test-Data/users.json).

---

## TC-011 — Inventory page loads with 6 products

| Field | Detail |
|---|---|
| **Priority** | Critical |
| **Tags** | `@smoke` `@sanity` |
| **Requirement** | REQ-INV-01 — Authenticated user sees full catalog |
| **Automation Priority** | P0 |
| **Difficulty** | Beginner |

**Why this case** — Confirms the catalog is the source of truth for all shopping flows.

**Preconditions**
- Logged in as `standard_user`

**Test Data**
`standard_user`

**Detailed Steps**
1. Complete login
2. Observe Products header and inventory list

**Expected Results**
- Exactly 6 `.inventory_item` cards visible
- Each card shows name, price, image, Add to cart

**Post Conditions**
- Still on inventory

**Playwright Concepts Covered**
`getByText`, `locator(".inventory_item")`, `toHaveCount(6)`

**Interview Questions**
1. How do you assert a list count in Playwright?
2. Why is catalog size a smoke check?

---

## TC-012 — Add a single product to cart from inventory

| Field | Detail |
|---|---|
| **Priority** | Critical |
| **Tags** | `@smoke` `@sanity` |
| **Requirement** | REQ-INV-02 — User can add one item |
| **Automation Priority** | P0 |
| **Difficulty** | Beginner |

**Why this case** — Core commerce action; foundation for cart/checkout.

**Preconditions**
- On inventory as `standard_user`

**Test Data**
Product: Sauce Labs Backpack

**Detailed Steps**
1. Click Add to cart for Backpack
2. Observe button and badge

**Expected Results**
- Button becomes Remove
- Cart badge shows `1`

**Post Conditions**
- One item in session cart

**Playwright Concepts Covered**
`getByRole`, `data-test` add/remove, badge assert

**Interview Questions**
1. How do you scope a locator to one product card?
2. getByRole vs CSS for buttons?

---

## TC-013 — Add multiple products to cart from inventory

| Field | Detail |
|---|---|
| **Priority** | High |
| **Tags** | `@sanity` `@regression` |
| **Requirement** | REQ-INV-03 — Multi-add works |
| **Automation Priority** | P1 |
| **Difficulty** | Beginner |

**Why this case** — Ensures badge and state scale beyond a single item.

**Preconditions**
- On inventory

**Test Data**
Backpack + Bike Light

**Detailed Steps**
1. Add two different products
2. Check badge

**Expected Results**
- Badge shows `2`
- Both buttons show Remove

**Post Conditions**
- Two items queued

**Playwright Concepts Covered**
Chained clicks, sequential expects

**Interview Questions**
1. How do you avoid flaky multi-step UI adds?

---

## TC-014 — Remove a product from cart directly on inventory page

| Field | Detail |
|---|---|
| **Priority** | High |
| **Tags** | `@regression` |
| **Requirement** | REQ-INV-04 — Remove toggles correctly |
| **Automation Priority** | P1 |
| **Difficulty** | Beginner |

**Why this case** — Validates reversible cart mutations without opening cart page.

**Preconditions**
- Item already added

**Test Data**
Backpack in cart

**Detailed Steps**
1. Click Remove on that item

**Expected Results**
- Button back to Add to cart
- Badge decreases or disappears

**Post Conditions**
- Item removed

**Playwright Concepts Covered**
State-dependent locator text

**Interview Questions**
1. How do soft assertions help multi-step cart checks?

---

## TC-015 — Cart badge count updates correctly on add/remove

| Field | Detail |
|---|---|
| **Priority** | High |
| **Tags** | `@regression` |
| **Requirement** | REQ-INV-05 — Badge is source of truth |
| **Automation Priority** | P1 |
| **Difficulty** | Intermediate |

**Why this case** — Badge bugs are highly visible customer defects.

**Preconditions**
- Logged in inventory

**Test Data**
Any two products

**Detailed Steps**
1. Add, assert badge, remove, assert badge

**Expected Results**
- Badge matches live cart size at each step

**Post Conditions**
- Clean cart optional

**Playwright Concepts Covered**
`toHaveText`, empty badge handling

**Interview Questions**
1. How do you assert an element is not visible when badge empty?

---

## TC-016 — problem_user shows broken or mismatched product images

| Field | Detail |
|---|---|
| **Priority** | Low |
| **Tags** | `@regression` |
| **Requirement** | REQ-INV-06 — Detect known image bugs |
| **Automation Priority** | P3 |
| **Difficulty** | Intermediate |

**Why this case** — Teaches bug hunting with intentional defective users.

**Preconditions**
- Login as `problem_user`

**Test Data**
problem_user

**Detailed Steps**
1. Open inventory
2. Inspect image src/alt uniqueness

**Expected Results**
- Document broken/mismatched images (known defect)

**Post Conditions**
- Session open

**Playwright Concepts Covered**
`getAttribute("src")`, soft expects

**Interview Questions**
1. When do you automate known-bug documentation vs fail CI?

---
