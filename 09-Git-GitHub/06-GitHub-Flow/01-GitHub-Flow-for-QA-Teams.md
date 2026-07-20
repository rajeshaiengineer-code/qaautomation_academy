# GitHub Flow for QA Teams

## What

**GitHub Flow** is a lightweight branching model: `main` is always deployable; all work happens on short-lived branches merged via PR.

## Why

Matches how CI/CD expects to run: every merge to `main` triggers regression; no complex Git Flow release branches unless needed.

## When

- Default workflow for test automation repos
- Pair with feature flags in app under test (optional)

## Where

1. Branch from `main`
2. Commit and push
3. Open PR
4. Review + CI green
5. Merge to `main`
6. Deploy/run nightly (optional)

## Advantages

- Simple to teach new QA engineers
- Fast feedback from CI on every PR

## Disadvantages

- Production apps may need Git Flow or trunk-based with feature flags — adapt for app repos, not just test repos

## Real-world examples

- `main` protected; 2 approvals + Playwright smoke required
- Nightly cron runs full suite on `main`

## Industry usage

Standard for microservices and test repos; CODEOWNERS assign framework maintainers.

## Best practices

- Keep `main` green — revert fast if broken
- Use draft PRs for WIP
- Automate stale branch cleanup

## Common mistakes

- Treating `main` as integration branch with broken tests
- Skipping PR because "it's only tests"

## Mermaid — GitHub Flow

```mermaid
flowchart LR
  main[main deployable]
  branch[feature branch]
  pr[Pull Request]
  ci[CI Playwright]
  merge[Merge]

  main --> branch
  branch --> pr
  pr --> ci
  ci --> merge
  merge --> main
```

## Practice exercises

1. Map your team's current workflow to GitHub Flow steps — note gaps.
2. Configure branch protection (document settings even if read-only).
3. Simulate revert: merge bad PR, `git revert` merge commit.

## Homework

Present a 5-minute "GitHub Flow for QA" onboarding doc for new hires.

## Interview questions

1. Describe GitHub Flow in five steps.
2. How does GitHub Flow differ from Git Flow?
3. What happens to `main` if CI is optional?
