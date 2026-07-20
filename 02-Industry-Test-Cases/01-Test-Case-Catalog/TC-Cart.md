# Cart — TC-025 to TC-029

Module: **Cart** · `/cart.html`

---

## TC-025 — Cart page displays all added items correctly

| Field | Detail |
|---|---|
| **Priority** | Critical |
| **Tags** | `@smoke` `@sanity` |
| **Requirement** | REQ-CART-01 |
| **Automation Priority** | P0 |
| **Difficulty** | Beginner |

**Why this case** — Cart is the last review before payment.

**Preconditions**
- 2 items added

**Test Data**
Backpack + Bike Light

**Detailed Steps**
1. Open cart via badge/link

**Expected Results**
- Both items listed with correct names/prices/qty

**Post Conditions**
- On cart page

**Playwright Concepts Covered**
toHaveCount, row assertions

**Interview Questions**
1. How do you assert table/list rows by text?

---

## TC-026 — Remove an item from the Cart page

| Field | Detail |
|---|---|
| **Priority** | High |
| **Tags** | `@regression` |
| **Requirement** | REQ-CART-02 |
| **Automation Priority** | P1 |
| **Difficulty** | Beginner |

**Why this case** — Removal must update cart and badge consistently.

**Preconditions**
- 2 items in cart

**Test Data**
Any item

**Detailed Steps**
1. Click Remove on one row

**Expected Results**
- One row remains; badge `1`

**Post Conditions**
- Cart updated

**Playwright Concepts Covered**
cart remove locators

**Interview Questions**
1. Why assert both cart rows and header badge?

---

## TC-027 — Continue Shopping button returns to inventory

| Field | Detail |
|---|---|
| **Priority** | Low |
| **Tags** | `@regression` |
| **Requirement** | REQ-CART-03 |
| **Automation Priority** | P2 |
| **Difficulty** | Beginner |

**Why this case** — Users often resume browsing mid-checkout.

**Preconditions**
- On cart

**Test Data**
N/A

**Detailed Steps**
1. Click Continue Shopping

**Expected Results**
- Land on `/inventory.html`

**Post Conditions**
- Cart contents unchanged

**Playwright Concepts Covered**
click + URL assert

**Interview Questions**
1. Difference between link and button roles here?

---

## TC-028 — Cart contents persist across navigation

| Field | Detail |
|---|---|
| **Priority** | High |
| **Tags** | `@regression` |
| **Requirement** | REQ-CART-04 |
| **Automation Priority** | P1 |
| **Difficulty** | Intermediate |

**Why this case** — Session persistence is critical for trust.

**Preconditions**
- Items in cart

**Test Data**
2 items

**Detailed Steps**
1. Go inventory, open a details page, return to cart

**Expected Results**
- Same items still present

**Post Conditions**
- Unchanged cart

**Playwright Concepts Covered**
multi-page navigation

**Interview Questions**
1. Where is cart state stored in this app?

---

## TC-029 — Checkout is reachable even with an empty cart

| Field | Detail |
|---|---|
| **Priority** | Low |
| **Tags** | `@negative` `@regression` |
| **Requirement** | REQ-CART-05 |
| **Automation Priority** | P3 |
| **Difficulty** | Intermediate |

**Why this case** — Documents actual product behavior for empty cart checkout.

**Preconditions**
- Empty cart

**Test Data**
none

**Detailed Steps**
1. Open cart
2. Click Checkout

**Expected Results**
- Observe whether Step One opens (document actual behavior)

**Post Conditions**
- Note findings

**Playwright Concepts Covered**
negative path exploration

**Interview Questions**
1. How do you handle apps that allow empty checkout?

---
