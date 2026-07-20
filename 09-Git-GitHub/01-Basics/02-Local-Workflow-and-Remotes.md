# Local Workflow and Remotes

## What

A **remote** is a named connection to another repository (usually `origin` on GitHub). **Fetch** downloads commits; **pull** fetches and merges; **push** uploads local commits.

## Why

Test automation lives in shared repos. Remotes keep your local copy synchronized with the team's source of truth.

## When

- After teammates merge PRs — pull latest `main`
- When your feature branch is ready — push and open PR
- When reviewing someone else's branch — fetch their remote branch

## Where

- `origin` — default remote URL in `.git/config`
- Fork workflow — your fork + upstream original repo

## Advantages

- `git fetch` lets you inspect remote changes safely before merging
- SSH keys or tokens authenticate pushes without passwords in scripts

## Disadvantages

- Push rejected if remote has commits you lack — must pull/rebase first
- Credential misconfiguration blocks CI and local push

## Real-world examples

- Pull `main` before rebasing your Playwright fix branch
- Push feature branch; GitHub Actions runs smoke tests automatically

## Industry usage

Trunk-based or GitHub Flow: short-lived branches, PR review, merge to `main`, CI validates.

## Best practices

- Set upstream on first push: `git push -u origin branch-name`
- Use `git pull --rebase` on feature branches to keep history linear (team policy permitting)
- Configure `.gitignore` for Playwright artifacts: `test-results/`, `playwright-report/`, `.env`

## Common mistakes

- Pushing to `main` directly without PR (bypasses review and CI gate)
- Using HTTPS with expired tokens in CI
- Forgetting `-u` on first push, then wondering why `git push` fails

## Syntax

```bash
git remote add origin git@github.com:org/repo.git
git fetch origin
git pull origin main
git push origin feature-branch
git branch -vv          # show tracking branches
git remote show origin
```

## Example — sync before test run

```bash
git fetch origin
git checkout main
git pull origin main
git checkout -
git rebase main         # update feature branch
npx playwright test
```

## Practice exercises

1. Add a remote to a local repo and push two branches.
2. Simulate a rejected push: commit on remote, then push without pulling — resolve.
3. List tracking info with `git branch -vv`.

## Homework

Document your team's pull-before-push policy in a one-page note; include when to merge vs rebase.

## Interview questions

1. Difference between `fetch`, `pull`, and `push`?
2. What is `origin`?
3. How do you set a branch to track a remote branch?
