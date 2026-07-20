# CI/CD Fundamentals for QA

## What

**CI (Continuous Integration)** automatically builds and tests every change. **CD (Continuous Delivery/Deployment)** automates release to environments after tests pass.

## Why

Catch broken tests and regressions within minutes of a PR — not days later in manual regression.

## When

- On every push to feature branches (smoke)
- On PR to `main` (regression subset)
- Nightly/on-demand (full suite including slow E2E)
- Before production deploy (gate)

## Where

- GitHub Actions, Jenkins, Azure DevOps, GitLab CI
- Docker agents for consistent browser dependencies

## Advantages

- Reproducible environment every run
- Parallel shards cut Playwright runtime
- Artifacts: HTML report, traces, videos on failure

## Disadvantages

- Flaky tests erode trust in CI — fix or quarantine
- Cost of parallel workers and storage

## Real-world examples

- PR runs `@smoke` tagged tests in 8 minutes
- Nightly runs full cross-browser matrix
- Slack notification on `main` failure

## Industry usage

Shift-left: developers and QA share same pipeline; quality gate blocks merge.

## Best practices

- Fail fast: lint → unit → smoke → full
- Cache `node_modules` and Playwright browsers
- Store secrets in CI vault, not repo
- Retry only infrastructure failures, not test flakes

## Common mistakes

- Running entire suite on every commit (slow feedback)
- No artifact upload on failure (can't debug CI-only failures)
- Hard-coded URLs instead of env-based config

## Pipeline stages (typical)

```mermaid
flowchart LR
  trigger[Push/PR] --> checkout[Checkout]
  checkout --> install[Install deps]
  install --> lint[Lint]
  lint --> test[Playwright tests]
  test --> report[Publish report]
  report --> notify[Notify team]
```

## Practice exercises

1. Sketch a pipeline for your current project with stage timings.
2. List which tests belong in PR vs nightly.

## Homework

Compare CI vs local run — document env differences causing failures.

## Interview questions

1. CI vs CD — define each.
2. What belongs in a QA pipeline stage?
3. How do you handle flaky tests in CI?
