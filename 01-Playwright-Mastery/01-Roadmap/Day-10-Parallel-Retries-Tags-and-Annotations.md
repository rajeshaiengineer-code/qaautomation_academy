# Day 10 — Parallel Execution, Retries, Tags, and Annotations

## Learning objectives

- Understand how Playwright distributes tests across workers for parallelism
- Configure `retries` and read retry attempts in reports
- Tag tests (`@smoke`, `@regression`) and run subsets with `--grep`
- Use annotations (`test.skip`, `test.fixme`, `test.fail`, `test.slow`) correctly

## Estimated time

4–5 hours

## Theory

Playwright Test parallelizes at the **worker** level: each worker is an isolated process running a subset of test files (or, with `fullyParallel: true`, individual tests). More workers = faster wall-clock time, up to your CPU/CI runner's limits (`workers` config or `--workers=N`).

**Retries** re-run a failed test up to N times; a test that passes on retry is marked "flaky" in the report — a signal to investigate, not a feature to hide behind.

**Tags** are just a naming convention embedded in the test title, e.g. `test('login works @smoke', ...)`, filtered via `npx playwright test --grep @smoke`. **Annotations** change how a test is treated: `test.skip()`, `test.fixme()` (known broken, tracked), `test.fail()` (expected to fail), `test.slow()` (triples the timeout).

```mermaid
flowchart TB
  suite[Full_Suite] --> workers[N_Workers]
  workers --> w1[Worker_1_Files_A_B]
  workers --> w2[Worker_2_Files_C_D]
  w1 --> result1{Pass}
  result1 -- no --> retry1[Retry_Up_To_N]
  retry1 --> flaky[Marked_Flaky_If_Eventually_Passes]
```

## Practical Session

1. Run the whole suite with different worker counts and compare timing:

   ```bash
   npx playwright test --workers=1
   npx playwright test --workers=4
   ```

2. Add tags to existing tests and filter:

   ```javascript
   test('standard_user can log in @smoke', async ({ page }) => { /* ... */ });
   test('locked_out_user is blocked @regression', async ({ page }) => { /* ... */ });
   ```

   ```bash
   npx playwright test --grep @smoke
   npx playwright test --grep-invert @regression
   ```

3. Simulate flakiness deliberately (e.g., assert on a randomly-timed condition) and configure `retries: 2` locally to watch a retry happen; inspect the "flaky" label in the HTML report.
4. Practice annotations:

   ```javascript
   test.skip('checkout with expired card', async ({ page }) => {
     // SauceDemo demo has no real payment backend to test this against
   });

   test.fixme('sort persists after page reload', async ({ page }) => {
     // Known limitation — tracked separately
   });
   ```

5. Add a `test.slow()` call to a naturally longer test (e.g., full checkout flow) and observe the increased timeout.

## Revision

- Worker-level parallelism vs `fullyParallel` test-level parallelism
- Retries and the "flaky" label — signal, not a fix
- `--grep` / `--grep-invert` filtering with tags
- `skip` vs `fixme` vs `fail` vs `slow`

## Homework

Tag every existing spec file's tests with either `@smoke` or `@regression` based on whether they cover the critical login/cart/checkout path (`@smoke`) or edge cases (`@regression`). Run each subset separately and record the timing difference.

## Mini Project

Configure a CI-like local run: `retries: 1`, `workers: 2`, tests tagged, and produce two separate report runs — one for `@smoke` only, one for the full `@regression` set — saving each HTML report to a distinct output folder using `--output`.

## Interview Questions

1. How does Playwright decide how to distribute tests across workers?
2. What does a "flaky" label in the HTML report actually mean, and what should you do about it?
3. How do you run only tests tagged `@smoke`, and only tests **not** tagged `@regression`?
4. What is the difference between `test.skip()` and `test.fixme()`?
5. When would `test.slow()` be the right tool versus just fixing a genuinely slow test?

## Common Mistakes

- Setting high `retries` in CI as a permanent workaround for known-flaky tests instead of fixing root causes
- Tagging inconsistently (`@Smoke`, `smoke`, `@SMOKE`) across files, breaking `--grep` filters
- Using `test.skip()` for tests that are actually broken and should be `test.fixme()` (so they're tracked, not silently ignored)
- Running max parallelism locally on a laptop already under load, causing false-negative failures from resource starvation

## Best Practices

- Keep a small, fast `@smoke` tag set for every commit; run full `@regression` on a schedule or before merge
- Treat every "flaky" report as a bug ticket, not noise
- Standardize tag casing and document it once (e.g., in `naming-conventions.md`)
- Tune `workers` per environment — higher in CI runners with more cores, lower locally if it causes instability

## Real-world Examples

Most CI pipelines run a `@smoke` tag on every push (fast feedback) and the full suite nightly or pre-release — tags plus parallel workers are exactly how large suites (1,000+ tests) stay usable.

## Playwright mapping

This is the execution strategy layer that sits directly on top of the [10-Config-Parallel](../10-Config-Parallel/README.md) concept folder and feeds into CI/CD pipelines covered later in the academy.

## Resources

- https://playwright.dev/docs/test-parallel
- https://playwright.dev/docs/test-retries
- https://playwright.dev/docs/test-annotations
- [../10-Config-Parallel/](../10-Config-Parallel/README.md)

## Related lessons

- Concept folder: [../10-Config-Parallel/](../10-Config-Parallel/README.md)

## Expected Outcome

You can tune parallelism and retries deliberately, tag and filter tests, and use annotations correctly instead of misusing `skip`.

## Daily Checklist

- [ ] Compared `--workers=1` vs `--workers=4` timing
- [ ] Tags added and `--grep`/`--grep-invert` used
- [ ] Observed a retry and the "flaky" label
- [ ] Annotations (`skip`, `fixme`, `slow`) demonstrated
- [ ] Homework: all tests tagged, timing recorded
- [ ] Mini project: separate smoke/regression report runs produced
- [ ] Interview questions answered aloud
