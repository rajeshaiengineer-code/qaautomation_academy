# Checkout — TC-030 to TC-037

Module: **Checkout**

Data: [checkout.json](../02-Test-Data/checkout.json)

---

## TC-030 — Checkout Step One accepts valid customer info

| Field | Detail |
|---|---|
| **Priority** | Critical |
| **Tags** | `@smoke` `@sanity` |
| **Requirement** | REQ-CHK-01 |
| **Automation Priority** | P0 |
| **Difficulty** | Beginner |

**Why this case** — Happy-path identity capture for orders.

**Preconditions**
- ≥1 item in cart; on Step One

**Test Data**
Valid first/last/postal

**Detailed Steps**
1. Fill First Name, Last Name, Postal Code
2. Click Continue

**Expected Results**
- Navigates to checkout overview (Step Two)

**Post Conditions**
- On overview

**Playwright Concepts Covered**
fill form, toHaveURL

**Interview Questions**
1. How do you structure form page objects?

---

## TC-031 — Checkout Step One rejects a missing first name

| Field | Detail |
|---|---|
| **Priority** | High |
| **Tags** | `@negative` `@regression` |
| **Requirement** | REQ-CHK-02 |
| **Automation Priority** | P1 |
| **Difficulty** | Beginner |

**Why this case** — Required-field validation prevents incomplete orders.

**Preconditions**
- On Step One

**Test Data**
last+postal only

**Detailed Steps**
1. Leave First Name empty
2. Continue

**Expected Results**
- Error: First Name is required; stay on Step One

**Post Conditions**
- Still on Step One

**Playwright Concepts Covered**
error banner assert

**Interview Questions**
1. How do you assert exact error text safely?

---

## TC-032 — Checkout Step One rejects a missing last name

| Field | Detail |
|---|---|
| **Priority** | High |
| **Tags** | `@negative` `@regression` |
| **Requirement** | REQ-CHK-03 |
| **Automation Priority** | P1 |
| **Difficulty** | Beginner |

**Why this case** — Symmetric required-field coverage.

**Preconditions**
- On Step One

**Test Data**
first+postal only

**Detailed Steps**
1. Leave Last Name empty
2. Continue

**Expected Results**
- Error mentions Last Name

**Post Conditions**
- Stay on Step One

**Playwright Concepts Covered**
same as TC-031

**Interview Questions**
1. Should negative form cases be data-driven?

---

## TC-033 — Checkout Step One rejects a missing postal code

| Field | Detail |
|---|---|
| **Priority** | High |
| **Tags** | `@negative` `@regression` |
| **Requirement** | REQ-CHK-04 |
| **Automation Priority** | P1 |
| **Difficulty** | Beginner |

**Why this case** — Postal validation for shipping.

**Preconditions**
- On Step One

**Test Data**
first+last only

**Detailed Steps**
1. Leave Postal empty
2. Continue

**Expected Results**
- Error mentions Postal Code

**Post Conditions**
- Stay on Step One

**Playwright Concepts Covered**
form validation

**Interview Questions**
1. How do you parameterize three required-field tests?

---

## TC-034 — Checkout Overview shows correct items subtotal tax and total

| Field | Detail |
|---|---|
| **Priority** | Critical |
| **Tags** | `@sanity` `@regression` |
| **Requirement** | REQ-CHK-05 |
| **Automation Priority** | P0 |
| **Difficulty** | Intermediate |

**Why this case** — Money math must be correct before Finish.

**Preconditions**
- Known items/prices in cart; on overview

**Test Data**
Backpack + Bike Light

**Detailed Steps**
1. Read item total, tax, total

**Expected Results**
- Numbers match expected arithmetic (tax ~8%)

**Post Conditions**
- On overview

**Playwright Concepts Covered**
parse currency strings, expect

**Interview Questions**
1. How do you avoid float flakiness in price asserts?

---

## TC-035 — Finish button completes the order and shows confirmation

| Field | Detail |
|---|---|
| **Priority** | Critical |
| **Tags** | `@smoke` `@e2e` |
| **Requirement** | REQ-CHK-06 |
| **Automation Priority** | P0 |
| **Difficulty** | Beginner |

**Why this case** — End of purchase — highest business value confirmation.

**Preconditions**
- On overview with valid cart

**Test Data**
N/A

**Detailed Steps**
1. Click Finish

**Expected Results**
- Confirmation: Thank you for your order! / `/checkout-complete.html`

**Post Conditions**
- Order complete; cart cleared

**Playwright Concepts Covered**
e2e smoke

**Interview Questions**
1. What belongs in smoke vs full e2e?

---

## TC-036 — Cancel on Step One returns to the Cart page

| Field | Detail |
|---|---|
| **Priority** | Medium |
| **Tags** | `@regression` |
| **Requirement** | REQ-CHK-07 |
| **Automation Priority** | P2 |
| **Difficulty** | Beginner |

**Why this case** — Cancel must be safe and predictable.

**Preconditions**
- On Step One

**Test Data**
N/A

**Detailed Steps**
1. Click Cancel

**Expected Results**
- Return to `/cart.html` with items intact

**Post Conditions**
- On cart

**Playwright Concepts Covered**
cancel navigation

**Interview Questions**
1. Cancel vs browser back differences?

---

## TC-037 — Cancel on Step Two returns to the Products page

| Field | Detail |
|---|---|
| **Priority** | Medium |
| **Tags** | `@regression` |
| **Requirement** | REQ-CHK-08 |
| **Automation Priority** | P2 |
| **Difficulty** | Beginner |

**Why this case** — Documents Step Two cancel target (inventory).

**Preconditions**
- On overview

**Test Data**
N/A

**Detailed Steps**
1. Click Cancel

**Expected Results**
- Lands on inventory/products

**Post Conditions**
- Cart may still hold items — assert actual behavior

**Playwright Concepts Covered**
cancel from overview

**Interview Questions**
1. Why assert post-cancel cart state explicitly?

---
