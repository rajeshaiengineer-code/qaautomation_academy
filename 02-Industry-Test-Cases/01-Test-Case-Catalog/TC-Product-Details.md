# Product Details — TC-017 to TC-020

Module: **Product Details**

---

## TC-017 — Navigate to product details from inventory

| Field | Detail |
|---|---|
| **Priority** | High |
| **Tags** | `@sanity` `@regression` |
| **Requirement** | REQ-PD-01 |
| **Automation Priority** | P1 |
| **Difficulty** | Beginner |

**Why this case** — Details page is required for informed purchase decisions.

**Preconditions**
- On inventory

**Test Data**
Any product name link

**Detailed Steps**
1. Click product name

**Expected Results**
- URL contains `inventory-item.html`
- Details header matches clicked product

**Post Conditions**
- On details page

**Playwright Concepts Covered**
navigation, toHaveURL, toHaveText

**Interview Questions**
1. How do you wait for SPA-like navigations?

---

## TC-018 — Product details content matches the inventory listing

| Field | Detail |
|---|---|
| **Priority** | Medium |
| **Tags** | `@regression` |
| **Requirement** | REQ-PD-02 |
| **Automation Priority** | P1 |
| **Difficulty** | Beginner |

**Why this case** — Prevents price/name drift between list and detail.

**Preconditions**
- Capture name+price on inventory first

**Test Data**
Backpack

**Detailed Steps**
1. Open details
2. Compare name and price

**Expected Results**
- Detail name/price equal inventory values

**Post Conditions**
- N/A

**Playwright Concepts Covered**
Variable capture across steps

**Interview Questions**
1. How do you share values between steps without POM yet?

---

## TC-019 — Add to cart from the product details page

| Field | Detail |
|---|---|
| **Priority** | High |
| **Tags** | `@regression` |
| **Requirement** | REQ-PD-03 |
| **Automation Priority** | P1 |
| **Difficulty** | Beginner |

**Why this case** — Alternate entry point into cart must work.

**Preconditions**
- On details

**Test Data**
Backpack details

**Detailed Steps**
1. Click Add to cart
2. Check badge

**Expected Results**
- Badge `1`; button Remove

**Post Conditions**
- Item in cart

**Playwright Concepts Covered**
Same patterns as inventory add

**Interview Questions**
1. Should details and inventory share a component object?

---

## TC-020 — Back button returns to inventory with state preserved

| Field | Detail |
|---|---|
| **Priority** | Medium |
| **Tags** | `@regression` |
| **Requirement** | REQ-PD-04 |
| **Automation Priority** | P2 |
| **Difficulty** | Intermediate |

**Why this case** — Back navigation must not lose cart state.

**Preconditions**
- Item added from details

**Test Data**
Backpack in cart

**Detailed Steps**
1. Click Back to products

**Expected Results**
- Inventory visible; badge still `1`

**Post Conditions**
- Cart preserved

**Playwright Concepts Covered**
history / click back link

**Interview Questions**
1. page.goBack vs app Back link — which to prefer?

---
