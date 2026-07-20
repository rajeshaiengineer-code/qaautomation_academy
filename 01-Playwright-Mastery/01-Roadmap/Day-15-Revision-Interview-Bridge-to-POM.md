# Day 15 — Revision, Interview Drill, and Bridge to POM

## Learning objectives

- Consolidate all 14 days into a single mental model of the Playwright API surface
- Drill the [Playwright interview bank](../14-Interview/README.md) out loud, timed
- Identify which parts of today's capstone would become Page Objects
- Know exactly what changes (and what doesn't) when moving to the Page Object Model

## Estimated time

4–6 hours

## Theory

Today has two halves: **revision + interview drilling** in the morning, and a **conceptual bridge to POM** in the afternoon.

Full-course recap map:

```mermaid
flowchart TB
  d1[Day01_Install] --> d2[Day02_Config]
  d2 --> d3[Day03_Locators]
  d3 --> d4[Day04_Actions]
  d4 --> d5[Day05_Assertions]
  d5 --> d6[Day06_Fixtures]
  d6 --> d7[Day07_Auth]
  d7 --> d8[Day08_Network]
  d8 --> d9[Day09_Reporting]
  d9 --> d10[Day10_Parallel]
  d10 --> d11[Day11_Frames_Tabs]
  d11 --> d12[Day12_DragDrop]
  d12 --> d13[Day13_DataDriven]
  d13 --> d14[Day14_Capstone]
  d14 --> pom[Page_Object_Model_Next]
```

**Why POM comes next:** in the Day 14 capstone, locators like `.inventory_item_name` and flows like "add to cart, go to cart, checkout" are scattered across spec files. The Page Object Model extracts each page's locators and actions into a class (`LoginPage`, `InventoryPage`, `CartPage`, `CheckoutPage`), so specs read like a business narrative (`await loginPage.loginAs('standard_user')`) instead of raw Playwright calls. Nothing about Playwright itself changes — POM is a code-organization pattern layered on top of everything you already know.

## Practical Session

1. Re-run the full Day 14 capstone suite once, cleanly, from scratch (fresh clone/`npm install` if possible) to prove it's portable, not just "works on my machine."
2. Speed-drill: open [`../14-Interview/playwright-interview-questions.md`](../14-Interview/playwright-interview-questions.md) and answer 25 questions aloud in under 45 minutes, marking any you hesitate on.
3. Re-read every "Common Mistakes" and "Best Practices" section from Days 01–13 in one pass (skim, don't re-read theory) and write down the 5 mistakes you personally made this week.
4. Sketch (on paper or in a `.md` file) what `LoginPage`, `InventoryPage`, `CartPage`, and `CheckoutPage` classes would look like for the capstone suite — just method signatures, no implementation yet:

   ```javascript
   // Sketch only — implemented for real in 03-Playwright-POM-Framework
   class LoginPage {
     constructor(page) { this.page = page; }
     async goto() { /* ... */ }
     async loginAs(username, password) { /* ... */ }
     async getErrorMessage() { /* ... */ }
   }
   ```

5. Preview [`../../03-Playwright-POM-Framework/README.md`](../../03-Playwright-POM-Framework/README.md) and note its folder layout (`pages/`, `tests/`, `fixtures/`) against your sketch.

## Revision

- Full Day 01–14 recap (see diagram above)
- Personal "top 5 mistakes this week" list
- Locator/action duplication as the core motivation for POM

## Homework

Write a one-page personal retrospective: 3 things you understand solidly, 2 things you're still shaky on, and 1 concrete plan (which day you'll re-do) before starting the POM module.

## Mini Project

Take exactly one spec file from Day 14 (`checkout.spec.js` recommended) and manually refactor it to call methods on your sketched `LoginPage`/`InventoryPage`/`CartPage`/`CheckoutPage` classes (implement just enough of each class to make this one file pass) — a hands-on, low-stakes preview of the full POM module.

## Interview Questions

1. Explain Playwright's execution model end to end: config → projects → workers → browser → context → page.
2. What is the single biggest reason teams adopt the Page Object Model on top of raw Playwright?
3. Which three Playwright concepts from this roadmap do you find teams misuse most often, and why?
4. How would you justify, to a non-technical stakeholder, why the suite uses tags, retries, and a setup project?
5. If a hiring manager said "walk me through a Playwright test you're proud of," which one would you pick from this roadmap and why?

## Common Mistakes

- Moving to POM before being fluent in raw Playwright fundamentals — POM then becomes a crutch that hides gaps
- Treating interview drilling as memorization instead of understanding trade-offs
- Skipping the personal retrospective, missing the chance to fix real gaps before they compound
- Refactoring the mini project's page classes with too much abstraction on day one (over-engineering before you've felt the pain POM solves)

## Best Practices

- Be able to write every Day 01–13 pattern from memory, not by copying — that's the actual "graduation" bar for this module
- Keep interview answers structured: definition → tiny code → mapping to real work → a mistake to avoid
- Let the pain of duplication (felt in the Day 14 capstone) motivate POM, rather than adopting it dogmatically
- Revisit this roadmap's Common Mistakes lists again after finishing the POM module — most of them resurface there

## Real-world Examples

Every serious QA/SDET interview includes some version of "explain Playwright's architecture" and "why would you use the Page Object Model" — today's drill directly targets both.

## Playwright mapping

This entire roadmap **is** the Playwright mapping; today's mapping is forward-looking: everything here becomes the raw material the [Playwright POM Framework](../../03-Playwright-POM-Framework/README.md) module organizes into a production framework.

## Resources

- [../14-Interview/playwright-interview-questions.md](../14-Interview/playwright-interview-questions.md)
- [../../03-Playwright-POM-Framework/README.md](../../03-Playwright-POM-Framework/README.md)
- https://playwright.dev/docs/pom

## Related lessons

- All concept folders `02` through `11`
- Next module: [03-Playwright-POM-Framework](../../03-Playwright-POM-Framework/README.md)

## Expected Outcome

You can explain the full Playwright fundamentals surface confidently, have identified your personal weak spots, and understand exactly why and how the Page Object Model will organize what you've built.

## Daily Checklist

- [ ] Capstone suite re-run cleanly from scratch
- [ ] 25 interview questions drilled aloud
- [ ] Personal "top 5 mistakes" list written
- [ ] Page class sketches written for all 4 pages
- [ ] Homework retrospective written
- [ ] Mini project: one spec file refactored against sketched page classes
- [ ] Ready to start [03-Playwright-POM-Framework](../../03-Playwright-POM-Framework/README.md)
