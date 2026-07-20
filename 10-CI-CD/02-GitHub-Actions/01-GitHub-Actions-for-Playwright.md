# GitHub Actions for Playwright

## What

**GitHub Actions** runs workflows defined in YAML under `.github/workflows/` on GitHub events (push, PR, schedule).

## Why

Native integration with PR checks, secrets, artifacts, and matrix builds — no separate CI server for many teams.

## When

- Primary CI for repos hosted on GitHub
- Scheduled nightly regression (`cron`)

## Where

See sample workflow: [examples/playwright.yml](examples/playwright.yml)

## Advantages

- Free tier for public repos; marketplace actions for Playwright
- Matrix: os × browser × shard
- `actions/upload-artifact` for reports

## Disadvantages

- Minute limits on private repos
- Cold start vs dedicated Jenkins agents

## Real-world examples

```yaml
on:
  pull_request:
  push:
    branches: [main]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npx playwright test --grep @smoke
```

## Industry usage

`playwright-github-action` or manual install; shard with `strategy.matrix.shardIndex`.

## Best practices

- Pin action versions (`@v4`)
- Use `npm ci` not `npm install`
- Upload `playwright-report/` on failure
- Set `retries: 2` in config for CI only via env `CI=true`

## Common mistakes

- Forgetting `--with-deps` on Ubuntu
- Not setting `timeout-minutes` on jobs
- Committing `.env` instead of GitHub Secrets

## Practice exercises

1. Copy [examples/playwright.yml](examples/playwright.yml) to a test repo.
2. Add matrix for chromium + firefox.
3. Add artifact upload step.

## Homework

Add a scheduled workflow running full suite at 2 AM UTC.

## Interview questions

1. Where do GitHub Actions workflows live?
2. How do you pass secrets to Playwright tests?
3. Explain sharding in GitHub Actions matrix.
