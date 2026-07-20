# Pull Requests and Code Review

## What

A **Pull Request (PR)** is a request to merge one branch into another on GitHub. It hosts the diff, discussion, reviews, and CI status checks.

## Why

QA automation code needs the same quality gates as production code: review catches flaky patterns, hard-coded waits, and missing assertions.

## When

- Feature complete on a branch — open PR to `main`
- Draft PR for early feedback on framework architecture
- Dependabot PRs for dependency updates — run full regression

## Where

- GitHub: PR tab, review comments, required reviewers
- CI: status checks must pass before merge

## Advantages

- Knowledge sharing across QA team
- Audit trail linked to tickets (JIRA/Linear IDs in title)
- Automated Playwright runs on every push to PR branch

## Disadvantages

- Review bottlenecks if PRs are too large
- Comment fatigue without clear ownership

## Real-world examples

- PR title: `[QA-452] test: add SauceDemo checkout E2E`
- Reviewer asks to replace `page.waitForTimeout` with web-first assertions
- Squash merge keeps `main` history readable

## Industry usage

Required reviewers, CODEOWNERS for `tests/` and `pages/`, branch protection requiring green CI.

## Best practices

- Small PRs (< 400 lines changed)
- Link ticket; add test plan in description
- Self-review diff before requesting others
- Respond to every comment — resolve or explain

## Common mistakes

- Opening PR without running tests locally
- Mixing unrelated refactors with new tests
- Ignoring CI failures ("flake on CI only")

## Syntax — GitHub CLI

```bash
gh pr create --title "test: login coverage" --body "## Summary\n- Added invalid creds cases\n\n## Test plan\n- [ ] npx playwright test tests/login"
gh pr list
gh pr checkout 42
gh pr merge 42 --squash
```

## Example PR description template

```markdown
## Summary
- Adds checkout POM and 3 E2E scenarios

## Test plan
- [ ] `npx playwright test tests/checkout`
- [ ] Smoke tag on CI green

## Related
- JIRA: QA-123
```

## Practice exercises

1. Open a draft PR on a test repo; add reviewers and labels.
2. Leave inline review comments on a teammate's locator choices.
3. Merge using squash vs merge commit — compare `git log`.

## Homework

Create a PR template file (`.github/pull_request_template.md`) for your team.

## Interview questions

1. What is the purpose of a PR vs pushing directly to main?
2. Squash merge vs rebase merge — when to use each?
3. How do required status checks enforce quality?
