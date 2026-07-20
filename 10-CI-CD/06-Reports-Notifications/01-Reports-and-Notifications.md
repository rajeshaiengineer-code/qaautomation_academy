# Reports and Notifications in CI

## What

CI pipelines **publish** Playwright HTML reports, JUnit XML, traces, and **notify** teams via Slack, email, or Teams on failure.

## Why

Without artifacts, CI failures are opaque. Notifications reduce time-to-fix on `main`.

## When

- Always upload reports on failure (storage permitting)
- Notify on `main` failure, not every PR flake (team policy)

## Where

- GitHub Actions: `upload-artifact`, Slack action
- Jenkins: HTML Publisher, email-ext
- Playwright reporters: `html`, `junit`, `blob` (merge reports)

## Config example

```javascript
// playwright.config.js
reporter: process.env.CI
  ? [['junit', { outputFile: 'results.xml' }], ['html', { open: 'never' }]]
  : [['html', { open: 'on-failure' }]],
```

## Merge sharded blob reports

```bash
npx playwright merge-reports --reporter html ./all-blob-reports
```

## Slack notification (concept)

```yaml
- name: Slack notify
  if: failure() && github.ref == 'refs/heads/main'
  uses: slackapi/slack-github-action@v1
  with:
    payload: |
      {"text": "Playwright failed on main: ${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}"}
  env:
    SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK }}
```

## Best practices

- Link directly to CI run and artifact
- Include failed test names in notification
- Retention policy for artifacts (7–14 days)

## Practice exercises

1. Enable JUnit reporter; verify XML parses in CI UI.
2. Add failure-only artifact upload to sample workflow.

## Interview questions

1. How do you debug a test that passes locally but fails in CI?
2. What reporters does Playwright support?
