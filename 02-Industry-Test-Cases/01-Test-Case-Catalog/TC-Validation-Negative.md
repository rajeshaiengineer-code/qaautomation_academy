# Validation / Negative — TC-044 to TC-047

Module: **Validation / Negative**

---

## TC-044 — Direct URL access to inventory without login is blocked

| Field | Detail |
|---|---|
| **Priority** | Critical |
| **Tags** | `@negative` `@regression` `@security` |
| **Requirement** | REQ-SEC-01 |
| **Automation Priority** | P1 |
| **Difficulty** | Intermediate |

**Why this case** — AuthZ: deep links must not bypass login.

**Preconditions**
- Cleared cookies/storage

**Test Data**
N/A

**Detailed Steps**
1. Goto `/inventory.html` directly

**Expected Results**
- Redirected to login or access denied

**Post Conditions**
- Unauthenticated

**Playwright Concepts Covered**
goto protected route

**Interview Questions**
1. How do storageState tests interact with this case?

---

## TC-045 — Login fields safely reject SQL-injection-style input

| Field | Detail |
|---|---|
| **Priority** | High |
| **Tags** | `@negative` `@regression` `@security` |
| **Requirement** | REQ-SEC-02 |
| **Automation Priority** | P1 |
| **Difficulty** | Intermediate |

**Why this case** — Basic injection resilience at UI boundary.

**Preconditions**
- On login

**Test Data**
`' OR '1'='1` style strings from users.json

**Detailed Steps**
1. Enter injection strings
2. Click Login

**Expected Results**
- Login fails with mismatch error; no crash

**Post Conditions**
- On login

**Playwright Concepts Covered**
fill weird chars

**Interview Questions**
1. What belongs in UI vs API security testing?

---

## TC-046 — Error banner close button dismisses the login error

| Field | Detail |
|---|---|
| **Priority** | Low |
| **Tags** | `@regression` |
| **Requirement** | REQ-VAL-01 |
| **Automation Priority** | P2 |
| **Difficulty** | Beginner |

**Why this case** — UX: errors must be dismissible.

**Preconditions**
- Trigger login error

**Test Data**
empty username

**Detailed Steps**
1. Click error X/close

**Expected Results**
- Error banner hidden

**Post Conditions**
- Fields remain

**Playwright Concepts Covered**
click close icon

**Interview Questions**
1. How do you locate the error close control accessibly?

---

## TC-047 — Cart badge count stays accurate through a full purchase cycle

| Field | Detail |
|---|---|
| **Priority** | Medium |
| **Tags** | `@regression` |
| **Requirement** | REQ-VAL-02 |
| **Automation Priority** | P1 |
| **Difficulty** | Intermediate |

**Why this case** — Cross-page consistency through checkout.

**Preconditions**
- Start empty

**Test Data**
standard flow

**Detailed Steps**
1. Add items
2. Checkout finish
3. Observe badge throughout

**Expected Results**
- Badge correct at each stage; empty after complete

**Post Conditions**
- Order complete

**Playwright Concepts Covered**
multi-page state

**Interview Questions**
1. Where would you put badge asserts in POM?

---
