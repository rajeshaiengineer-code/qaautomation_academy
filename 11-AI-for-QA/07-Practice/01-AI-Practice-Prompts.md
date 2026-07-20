# AI Practice Prompts

Copy, adapt, and run these prompts. Record what worked in your prompt library.

## Prompt 1 — Test case table
```
Role: QA analyst.
From this acceptance criteria: [paste]
Output markdown table: TC-ID, Title, Preconditions, Steps, Expected, Priority, Tag suggestion.
Cover happy path + 5 negatives + 2 edge cases.
Link concepts to equivalence partitioning.
```

## Prompt 2 — Locator upgrade
```
Upgrade these CSS locators to Playwright getBy* locators.
Explain each mapping. Flag if DOM lacks accessible name.
[paste locators + HTML]
```

## Prompt 3 — Flake hunt
```
Analyze this test for flakiness sources:
[paste spec]
List: hard waits, race conditions, missing awaits, non-deterministic data.
Suggest patched code.
```

## Prompt 4 — API + UI combo
```
Given REST endpoint POST /login and UI login form,
 propose integration test strategy: which layers to mock vs E2E.
Reference Playwright route.fulfill and APIRequestContext.
```

## Prompt 5 — POM audit
```
Audit this Page Object for SOLID and Playwright best practices:
[paste class]
Score /10 with actionable fixes.
```

## Prompt 6 — BDD feature
```
Write Gherkin feature for checkout with Scenario Outline for payment types.
No step definitions — link to [04-BDD-Cucumber](../../04-BDD-Cucumber-Framework/README.md).
```

## Prompt 7 — SQL test data
```
Write SQL to seed 5 users with varied roles for login tests.
Tables: users(id, email, role, locked). Include cleanup script.
```

## Prompt 8 — CI failure
```
GitHub Actions log excerpt:
[paste]
Hypothesize failure cause and suggest pipeline fix.
Playwright 1.49, ubuntu-latest, shard 2/2.
```

## Self-assessment

- [ ] I can write RTCF prompts without examples
- [ ] I verify all generated code by running tests
- [ ] I never commit AI output without review
- [ ] I link AI work back to canonical module lessons

## Related

- [13-Assignments](../../13-Assignments/README.md) — AI-themed weekly tasks
- [14-Interview-Preparation](../../14-Interview-Preparation/README.md)
