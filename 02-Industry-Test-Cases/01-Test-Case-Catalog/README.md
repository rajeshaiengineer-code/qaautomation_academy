# 01-Test-Case-Catalog

## Learning objectives

- Read and write industry-standard manual test cases for a real web app (SauceDemo)
- Recognize how Priority, Tags, and Automation Priority drive real regression suites
- Connect every test case to the Playwright concepts needed to automate it

## Prerequisites

- [02-Industry-Test-Cases README](../README.md)
- Academy standards: [17-Documentation](../../17-Documentation/README.md)

## Status

**Complete**

## What you will learn

The full catalog of **50 test cases (TC-001–TC-050)** for [https://www.saucedemo.com](https://www.saucedemo.com), grouped by module and written in the order a learner should study and later automate them.

## Structure

```
01-Test-Case-Catalog/
├── README.md                   # this file — legend + index
├── 00-INDEX.md                  # one-row-per-TC master table (all 50)
├── TC-Login.md                  # TC-001 – TC-010
├── TC-Inventory.md              # TC-011 – TC-016
├── TC-Product-Details.md        # TC-017 – TC-020
├── TC-Sorting.md                # TC-021 – TC-024
├── TC-Cart.md                   # TC-025 – TC-029
├── TC-Checkout.md                # TC-030 – TC-037
├── TC-Navigation.md             # TC-038 – TC-041
├── TC-Logout.md                  # TC-042 – TC-043
├── TC-Validation-Negative.md    # TC-044 – TC-047
└── TC-E2E-Regression.md         # TC-048 – TC-050
```

## Case count by module

| Module | File | Case range | Count |
|---|---|---|---|
| Login | [TC-Login.md](TC-Login.md) | TC-001–TC-010 | 10 |
| Inventory | [TC-Inventory.md](TC-Inventory.md) | TC-011–TC-016 | 6 |
| Product Details | [TC-Product-Details.md](TC-Product-Details.md) | TC-017–TC-020 | 4 |
| Sorting | [TC-Sorting.md](TC-Sorting.md) | TC-021–TC-024 | 4 |
| Cart | [TC-Cart.md](TC-Cart.md) | TC-025–TC-029 | 5 |
| Checkout | [TC-Checkout.md](TC-Checkout.md) | TC-030–TC-037 | 8 |
| Navigation | [TC-Navigation.md](TC-Navigation.md) | TC-038–TC-041 | 4 |
| Logout | [TC-Logout.md](TC-Logout.md) | TC-042–TC-043 | 2 |
| Validation / Negative / Security | [TC-Validation-Negative.md](TC-Validation-Negative.md) | TC-044–TC-047 | 4 |
| End-to-End / Regression | [TC-E2E-Regression.md](TC-E2E-Regression.md) | TC-048–TC-050 | 3 |
| **Total** | | | **50** |

## Field legend (applies to every test case)

Every test case in this catalog uses the same 14 fields so cases can be diffed, reviewed, and automated consistently.

| Field | Meaning |
|---|---|
| **Test Case ID** | Unique, sequential ID `TC-NNN`, stable across revisions |
| **Title** | Short, action-oriented summary |
| **Priority** | Business/testing priority: `Critical`, `High`, `Medium`, `Low` |
| **Requirement** | The behavior/requirement being verified (`REQ-<MODULE>-NN`) |
| **Module** | App area under test (Login, Inventory, Cart, Checkout, ...) |
| **Preconditions** | State the app/browser must be in before Step 1 |
| **Test Data** | Concrete data used, cross-linked to [02-Test-Data](../02-Test-Data/README.md) |
| **Detailed Steps** | Numbered, unambiguous, one action per step |
| **Expected Results** | Observable, verifiable outcome per step group |
| **Post Conditions** | State of the app/session after the case passes |
| **Automation Priority** | `P0` (day-one smoke), `P1` (core regression), `P2` (secondary), `P3` (nice-to-have) |
| **Playwright Concepts Covered** | Locator/assertion/action APIs a learner will practice |
| **Difficulty** | `Beginner`, `Intermediate`, `Advanced` for the learner automating it |
| **Interview Questions** | 2–3 questions an interviewer could ask about this scenario |

Every case also carries:

- **Tags** — one or more of `@smoke`, `@sanity`, `@regression`, `@e2e`, `@negative`, matching [naming-conventions.md](../../17-Documentation/naming-conventions.md)
- **Why this case** — one or two sentences on the real-world risk this test protects against (not just "to test the feature")

## Priority and automation-priority scales

| Priority | Meaning |
|---|---|
| Critical | Blocks release if broken; core revenue/auth path |
| High | Major user-facing flow, high usage |
| Medium | Important but has workarounds or lower usage |
| Low | Edge case, cosmetic, or rarely hit path |

| Automation Priority | Meaning |
|---|---|
| P0 | Automate first — smoke suite, runs on every commit |
| P1 | Automate early — core regression suite |
| P2 | Automate once P0/P1 are stable — secondary regression |
| P3 | Automate last or keep manual/exploratory — low ROI to automate |

## How to navigate

1. Read the parent module README first.
2. Start with [00-INDEX.md](00-INDEX.md) for the full list, then open each `TC-*.md` file in the order shown above — it matches [04-Learning-Order](../04-Learning-Order/README.md).
3. Use Related modules for cross-links; do not duplicate theory from canonical homes.

## Navigation

- **Module home:** [02-Industry-Test-Cases](../README.md)
- **Parent:** [02-Industry-Test-Cases](../README.md)
- **Next:** [02-Test-Data](../02-Test-Data/README.md)

## Related modules

- [02-Industry-Test-Cases](../README.md)
- [03-Module-Mapping](../03-Module-Mapping/README.md)
- [04-Learning-Order](../04-Learning-Order/README.md)
- [LEARNING-ROADMAP.md](../../LEARNING-ROADMAP.md)
- [17-Documentation](../../17-Documentation/README.md)

## Checklist

- [x] Know why this folder exists
- [x] Know its parent module
- [x] 50 test cases written (TC-001–TC-050) across 10 modules
- [x] Every case has all 14 required fields plus Tags and "Why this case"


## Status
**Complete**
