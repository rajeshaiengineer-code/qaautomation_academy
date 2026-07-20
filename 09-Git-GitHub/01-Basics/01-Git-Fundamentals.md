# Git Fundamentals

## What

**Git** is a distributed version control system that tracks changes to files over time. Each snapshot is a **commit** stored in a local **repository** (`.git` folder).

## Why

Automation engineers share test code, frameworks, and CI configs. Git gives history, rollback, branching for features, and safe collaboration without overwriting teammates.

## When

- Starting any new automation project
- Before every commit of test changes
- When syncing with remote (`git pull` / `git push`)

## Where

- Local machine: commits, branches, stash
- Remote (GitHub): pull requests, code review, CI triggers
- CI/CD: clones repo, runs tests on each push/PR

## Advantages

- Full history and blame for debugging flaky test changes
- Branching enables parallel feature work
- Works offline after clone

## Disadvantages

- Learning curve for merge/rebase concepts
- Large binary artifacts (videos, traces) bloat repos — use `.gitignore` and artifacts storage

## Real-world examples

- Commit a new Page Object after refactoring locators
- Revert a commit that broke nightly regression
- Tag `v2.1.0` when releasing a framework version

## Industry usage

Every QA team uses Git with GitHub, GitLab, or Azure DevOps. Pull requests gate merges; CI runs Playwright on each PR.

## Best practices

- Commit small, logical units with clear messages
- Never commit secrets — use env vars and `.env` in `.gitignore`
- Pull before starting work each day

## Common mistakes

- `git add .` without reviewing diff (commits debug code)
- Committing `node_modules/` or `test-results/`
- Force-pushing shared branches

## Syntax

```bash
git init
git clone <url>
git status
git add <file>
git commit -m "feat: add login POM"
git log --oneline
git diff
git remote -v
git pull origin main
git push origin feature/login-tests
```

## Example — daily QA workflow

```bash
git checkout main
git pull origin main
git checkout -b feature/cart-checkout-tests
# edit tests...
git add tests/cart.spec.js pages/CartPage.js
git commit -m "test: add checkout happy path"
git push -u origin feature/cart-checkout-tests
```

## Practice exercises

1. Initialize a repo and make three commits with meaningful messages.
2. Use `git log --oneline --graph` after each commit.
3. Undo the last commit with `git reset --soft HEAD~1` and recommit with a better message.

## Homework

Clone a public Playwright repo, create a branch, add a README note, push, and open a draft PR (no merge required).

## Interview questions

1. What is the difference between Git and GitHub?
2. Explain `git status` output (staged vs unstaged).
3. What does `git clone` do vs `git init`?
