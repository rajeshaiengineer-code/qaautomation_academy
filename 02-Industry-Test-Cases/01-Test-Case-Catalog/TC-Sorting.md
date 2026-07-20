# Sorting — TC-021 to TC-024

Module: **Sorting**

---

## TC-021 — Sort products by name A to Z

| Field | Detail |
|---|---|
| **Priority** | Medium |
| **Tags** | `@sanity` `@regression` |
| **Requirement** | REQ-SORT-21 |
| **Automation Priority** | P1 |
| **Difficulty** | Beginner |

**Why this case** — Default alphabetical order for catalog browsing.

**Preconditions**
- On inventory as standard_user

**Test Data**
Sort dropdown

**Detailed Steps**
1. Open sort select
2. Select option `az`
3. Read product names/prices in order

**Expected Results**
- Visible order matches selected sort rule

**Post Conditions**
- Sort persists until changed

**Playwright Concepts Covered**
`selectOption`, evaluate order arrays

**Interview Questions**
1. How do you assert list order in Playwright?

---

## TC-022 — Sort products by name Z to A

| Field | Detail |
|---|---|
| **Priority** | Medium |
| **Tags** | `@regression` |
| **Requirement** | REQ-SORT-22 |
| **Automation Priority** | P1 |
| **Difficulty** | Beginner |

**Why this case** — Reverse name sort must reorder DOM list.

**Preconditions**
- On inventory as standard_user

**Test Data**
Sort dropdown

**Detailed Steps**
1. Open sort select
2. Select option `za`
3. Read product names/prices in order

**Expected Results**
- Visible order matches selected sort rule

**Post Conditions**
- Sort persists until changed

**Playwright Concepts Covered**
`selectOption`, evaluate order arrays

**Interview Questions**
1. How do you assert list order in Playwright?

---

## TC-023 — Sort products by price low to high

| Field | Detail |
|---|---|
| **Priority** | Medium |
| **Tags** | `@regression` |
| **Requirement** | REQ-SORT-23 |
| **Automation Priority** | P1 |
| **Difficulty** | Beginner |

**Why this case** — Price ascending validates numeric sort.

**Preconditions**
- On inventory as standard_user

**Test Data**
Sort dropdown

**Detailed Steps**
1. Open sort select
2. Select option `lohi`
3. Read product names/prices in order

**Expected Results**
- Visible order matches selected sort rule

**Post Conditions**
- Sort persists until changed

**Playwright Concepts Covered**
`selectOption`, evaluate order arrays

**Interview Questions**
1. How do you assert list order in Playwright?

---

## TC-024 — Sort products by price high to low

| Field | Detail |
|---|---|
| **Priority** | Medium |
| **Tags** | `@regression` |
| **Requirement** | REQ-SORT-24 |
| **Automation Priority** | P1 |
| **Difficulty** | Beginner |

**Why this case** — Price descending for premium-first browsing.

**Preconditions**
- On inventory as standard_user

**Test Data**
Sort dropdown

**Detailed Steps**
1. Open sort select
2. Select option `hilo`
3. Read product names/prices in order

**Expected Results**
- Visible order matches selected sort rule

**Post Conditions**
- Sort persists until changed

**Playwright Concepts Covered**
`selectOption`, evaluate order arrays

**Interview Questions**
1. How do you assert list order in Playwright?

---
