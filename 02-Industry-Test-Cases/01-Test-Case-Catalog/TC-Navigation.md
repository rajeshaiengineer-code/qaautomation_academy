# Navigation — TC-038 to TC-041

Module: **Navigation** (hamburger menu)

---

## TC-038 — Hamburger menu opens and closes correctly

| Field | Detail |
|---|---|
| **Priority** | Medium |
| **Tags** | `@sanity` `@regression` |
| **Requirement** | REQ-NAV-01 |
| **Automation Priority** | P1 |
| **Difficulty** | Beginner |

**Why this case** — Primary mobile/desktop nav affordance.

**Preconditions**
- Logged in inventory

**Test Data**
N/A

**Detailed Steps**
1. Open menu
2. Close menu (X)

**Expected Results**
- Menu panel visible then hidden

**Post Conditions**
- Inventory still shown

**Playwright Concepts Covered**
getByRole button menu

**Interview Questions**
1. How do you wait for CSS transitions in menus?

---

## TC-039 — All Items link resets the view to the inventory page

| Field | Detail |
|---|---|
| **Priority** | Medium |
| **Tags** | `@regression` |
| **Requirement** | REQ-NAV-02 |
| **Automation Priority** | P2 |
| **Difficulty** | Beginner |

**Why this case** — All Items is the home reset for shoppers.

**Preconditions**
- On cart or details

**Test Data**
N/A

**Detailed Steps**
1. Open menu
2. Click All Items

**Expected Results**
- Inventory displayed

**Post Conditions**
- On inventory

**Playwright Concepts Covered**
menu navigation

**Interview Questions**
1. Should All Items clear filters/sort?

---

## TC-040 — About link navigates to the Sauce Labs marketing site

| Field | Detail |
|---|---|
| **Priority** | Low |
| **Tags** | `@regression` |
| **Requirement** | REQ-NAV-03 |
| **Automation Priority** | P3 |
| **Difficulty** | Intermediate |

**Why this case** — External link handling / new tab patterns.

**Preconditions**
- Menu open

**Test Data**
N/A

**Detailed Steps**
1. Click About
2. Handle possible new tab/URL

**Expected Results**
- Navigates to saucelabs.com (or opened tab)

**Post Conditions**
- External site

**Playwright Concepts Covered**
expect popup / URL

**Interview Questions**
1. How do you test links that open a new tab?

---

## TC-041 — Reset App State clears the cart

| Field | Detail |
|---|---|
| **Priority** | Medium |
| **Tags** | `@regression` |
| **Requirement** | REQ-NAV-04 |
| **Automation Priority** | P1 |
| **Difficulty** | Intermediate |

**Why this case** — Reset is critical for test isolation demos.

**Preconditions**
- Items in cart

**Test Data**
2 items

**Detailed Steps**
1. Open menu
2. Click Reset App State
3. Check badge/cart

**Expected Results**
- Cart empty; badge gone

**Post Conditions**
- Clean state

**Playwright Concepts Covered**
reset + reload considerations

**Interview Questions**
1. Why is Reset useful in automation setup?

---
