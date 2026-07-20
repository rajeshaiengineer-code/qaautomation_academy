# Logout — TC-042 to TC-043

Module: **Logout**

---

## TC-042 — Logout redirects to login and ends the session

| Field | Detail |
|---|---|
| **Priority** | Critical |
| **Tags** | `@smoke` `@sanity` |
| **Requirement** | REQ-OUT-01 |
| **Automation Priority** | P0 |
| **Difficulty** | Beginner |

**Why this case** — Session termination is a security requirement.

**Preconditions**
- Logged in

**Test Data**
standard_user

**Detailed Steps**
1. Open menu
2. Click Logout

**Expected Results**
- Login page shown; session ended

**Post Conditions**
- Unauthenticated

**Playwright Concepts Covered**
menu logout

**Interview Questions**
1. How do you verify cookies cleared after logout?

---

## TC-043 — Browser back after logout does not restore the session

| Field | Detail |
|---|---|
| **Priority** | High |
| **Tags** | `@negative` `@regression` |
| **Requirement** | REQ-OUT-02 |
| **Automation Priority** | P1 |
| **Difficulty** | Intermediate |

**Why this case** — Prevents back-button session resurrection.

**Preconditions**
- Just logged out

**Test Data**
N/A

**Detailed Steps**
1. Press browser Back

**Expected Results**
- Must not show authenticated inventory without re-login (redirect/login)

**Post Conditions**
- Still unauthenticated

**Playwright Concepts Covered**
goBack + URL/auth assert

**Interview Questions**
1. How do you test cache/history auth issues?

---
