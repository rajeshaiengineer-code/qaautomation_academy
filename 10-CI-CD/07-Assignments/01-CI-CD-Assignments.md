# CI/CD Assignments

## Assignment 1 — First pipeline (Week 1)

**Goal:** Run Playwright smoke tests on PR.

**Tasks:**
1. Copy [playwright.yml](../02-GitHub-Actions/examples/playwright.yml) into a repo.
2. Add `@smoke` tags to 3 tests ([01-Playwright-Mastery](../../01-Playwright-Mastery/README.md)).
3. Verify green check on PR.

**Links:** [GitHub Actions lesson](../02-GitHub-Actions/01-GitHub-Actions-for-Playwright.md), [09-Git-GitHub](../../09-Git-GitHub/README.md)

## Assignment 2 — Matrix and shards (Week 2)

**Goal:** Cut runtime with browser matrix + 2 shards.

**Tasks:**
1. Extend workflow matrix per sample.
2. Document total CI minutes before/after.

**Links:** [10-Config-Parallel](../../01-Playwright-Mastery/10-Config-Parallel/README.md)

## Assignment 3 — Docker local CI (Week 3)

**Goal:** Run tests in Playwright Docker image locally.

**Tasks:**
1. Write Dockerfile from [05-Docker](../05-Docker/01-Docker-in-CI-for-Playwright.md).
2. Run against SauceDemo with `BASE_URL` env.

## Assignment 4 — Reports (Week 4)

**Goal:** Publish HTML report artifact and JUnit.

**Tasks:**
1. Configure reporters in `playwright.config.js`.
2. Upload artifacts on failure only.

**Links:** [09-Reporting-Debug](../../01-Playwright-Mastery/09-Reporting-Debug/README.md)

## Assignment 5 — Compare CI platforms

**Goal:** Write 1-page comparison: GitHub Actions vs Jenkins vs ADO for your context.

**Deliverable:** Markdown doc with recommendation.

## Rubric

| Criteria | Points |
|----------|--------|
| Pipeline runs green | 30 |
| Artifacts on failure | 20 |
| Secrets not in repo | 20 |
| Documentation | 15 |
| Matrix/shard (bonus) | 15 |
