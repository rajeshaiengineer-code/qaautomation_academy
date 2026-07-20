# Day 14 — Mini E2E SauceDemo Suite (Capstone)

## Learning objectives

- Combine everything from Days 01–13 into one cohesive, professional-looking test suite
- Structure a small suite with fixtures, tags, and organized spec files instead of one giant file
- Produce a clean HTML report as a deliverable artifact
- Self-review the suite against the Best Practices lists from the whole roadmap

## Estimated time

5–6 hours

## Theory

Today has no new Playwright API — it's an **integration day**. Production suites are judged not just on individual tests passing, but on structure: sensible file organization, shared fixtures, consistent tagging, and a report a teammate could open cold and understand.

Target structure for today's capstone:

```
pw-mastery-day14/
├── playwright.config.js
├── fixtures/
│   └── auth.fixture.js       # loggedInPage fixture (Day 06/07 style)
├── test-data/
│   └── users.json            # Day 13 style
├── tests/
│   ├── auth.setup.js         # Day 07 style
│   ├── login.spec.js         # @smoke + @regression, data-driven (Day 01/13)
│   ├── inventory.spec.js     # locators + sorting (Day 03/04)
│   ├── cart.spec.js          # actions + assertions (Day 04/05)
│   └── checkout.spec.js      # full flow + screenshot evidence (Day 04/09)
└── playwright/.auth/         # gitignored
```

```mermaid
flowchart LR
  login[login.spec.js] --> inventory[inventory.spec.js]
  inventory --> cart[cart.spec.js]
  cart --> checkout[checkout.spec.js]
  checkout --> report[HTML_Report_Deliverable]
```

## Practical Session

1. Scaffold the folder structure above inside a fresh or existing Playwright project.
2. `login.spec.js` — data-driven matrix from Day 13, tagged `@smoke` for the standard_user case and `@regression` for the rest.
3. `inventory.spec.js` — uses the `loggedInPage` fixture; covers product count, sort options (all four), and one filtered-row assertion (Day 03/04 style).
4. `cart.spec.js` — add/remove multiple products, badge count assertions, at least one negative case (removing from an empty cart should not error the app).
5. `checkout.spec.js` — full checkout flow end to end, with `retain-on-failure` diagnostics and one deliberate documentation screenshot at the confirmation step (Day 09 style).
6. Wire `auth.setup.js` + a `chromium` project with `dependencies: ['setup']` (Day 07) so only `login.spec.js` performs a real UI login; everything else reuses storage state.
7. Run the full suite, then run `@smoke` only, and generate two separate HTML reports (`--output` per run).

## Revision

- Full recap: config/projects → locators → actions → assertions → fixtures → auth → network → reporting → parallel/tags → advanced UI → data-driven
- Why file-per-feature beats one giant spec file at any real scale
- The role of a setup project + fixtures in keeping a "mini suite" fast

## Homework

Add a `README.md` inside your capstone project folder describing: how to install, how to run the full suite, how to run smoke-only, and where to find the HTML report — written as if handing this off to a new teammate.

## Mini Project

This entire day **is** the mini project. Extra-credit stretch: add a GitHub Actions-style note (not necessarily a working workflow) in comments at the top of `playwright.config.js` describing how `workers`, `retries`, and `reporter` would change when `process.env.CI` is set, tying back to Day 02 and Day 10.

## Interview Questions

1. How would you structure a Playwright suite with more than 100 tests across many features?
2. Why put login in a setup project instead of every spec file logging in independently?
3. How do you decide which tests deserve the `@smoke` tag?
4. What would you check first if this suite suddenly became flaky in CI but not locally?
5. Walk through, end to end, everything that happens when you run `npx playwright test` in this capstone project.

## Common Mistakes

- One 500-line spec file covering the whole app instead of feature-based files
- Copy-pasting login code into every spec file despite having a working fixture/setup project
- Tagging almost everything `@smoke`, defeating the purpose of a fast subset
- Skipping the HTML report review, trusting only the terminal's pass/fail summary

## Best Practices

- One feature per spec file, named after the feature (`cart.spec.js`, not `test3.spec.js`)
- Fixtures/setup projects for anything repeated 3+ times
- A small, trustworthy `@smoke` tag set reviewed periodically
- A project-level README so any teammate can run the suite without asking questions

## Real-world Examples

This is, almost verbatim, the shape of a real junior/mid-level SDET's first "starter framework" at a new job — proof you can independently structure a small but professional suite.

## Playwright mapping

Today bridges directly into [12-Practice](../12-Practice/README.md), [13-Assignments](../13-Assignments/README.md), and ultimately the full [Playwright POM Framework](../../03-Playwright-POM-Framework/README.md) module, which formalizes today's structure with real Page Object classes.

## Resources

- All Day 01–13 resource links in this roadmap
- https://playwright.dev/docs/best-practices
- [../12-Practice/](../12-Practice/README.md)

## Related lessons

- All concept folders `02` through `11`

## Expected Outcome

You have a small, well-structured, multi-file Playwright suite covering login, inventory, cart, and checkout on SauceDemo, with tags, a setup project, fixtures, and a clean report — a legitimate portfolio artifact.

## Daily Checklist

- [ ] Folder structure scaffolded as shown
- [ ] `login.spec.js`, `inventory.spec.js`, `cart.spec.js`, `checkout.spec.js` all passing
- [ ] Setup project + `loggedInPage` fixture wired correctly
- [ ] Full suite and `@smoke`-only reports generated
- [ ] Homework project README written
- [ ] Interview questions answered aloud
