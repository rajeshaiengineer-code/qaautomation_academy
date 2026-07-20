# Branches and Merging

## What

A **branch** is a movable pointer to a line of commits. **Merging** combines histories — typically a feature branch into `main` via a merge commit or fast-forward.

## Why

Parallel work: one engineer fixes login tests while another adds API mocks — branches isolate changes until ready to integrate.

## When

- Every new story, bug fix, or spike
- Release branches for stabilization (`release/2.0`)
- Hotfix branches off production tags

## Where

- Local: `git branch`, `git checkout -b`
- GitHub: branch protection on `main`, required CI checks

## Advantages

- Isolated experiments without breaking `main`
- Easy to abandon a branch without affecting others

## Disadvantages

- Long-lived branches increase merge pain
- Merge commits clutter history if not squashed (team preference)

## Real-world examples

- `feature/playwright-auth-storage` merged after PR approval
- `hotfix/flaky-cart-test` merged and cherry-picked to release branch

## Industry usage

GitHub Flow: branch from `main` → PR → merge → delete branch. Some teams squash merges for linear history.

## Best practices

- Keep branches short-lived (< 3 days ideal)
- Name branches: `feature/`, `fix/`, `test/`, `chore/`
- Delete merged branches on GitHub

## Common mistakes

- Merging `main` into feature repeatedly without resolving conflicts early
- Working directly on `main`
- Giant branches with unrelated changes

## Syntax

```bash
git branch                          # list
git checkout -b feature/login       # create and switch
git switch -c feature/login         # modern equivalent
git merge feature/login             # merge into current branch
git merge --no-ff feature/login     # always create merge commit
git branch -d feature/login           # delete merged branch
```

## Example — merge after PR review

```bash
git checkout main
git pull origin main
git merge --no-ff feature/checkout-tests -m "Merge feature/checkout-tests"
git push origin main
```

## Mermaid — branch merge

```mermaid
gitGraph
  commit id: "A"
  branch feature
  checkout feature
  commit id: "B"
  commit id: "C"
  checkout main
  merge feature id: "D"
```

## Practice exercises

1. Create two branches from the same commit; merge both into `main` sequentially.
2. Observe fast-forward vs merge commit with `--no-ff`.
3. Delete local and remote branches after merge.

## Homework

Draw a diagram of your last three branches and merge strategy used.

## Interview questions

1. Fast-forward merge vs three-way merge?
2. When would you use `--no-ff`?
3. How do branch protection rules help QA repos?
