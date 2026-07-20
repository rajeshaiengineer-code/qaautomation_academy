# Rebase, Cherry-Pick, and Stash

## What

- **Rebase** replays your commits on top of another base — linear history.
- **Cherry-pick** copies a specific commit onto the current branch.
- **Stash** temporarily shelves uncommitted changes.

## Why

- Rebase keeps feature history clean before PR
- Cherry-pick ports a hotfix to multiple release branches
- Stash lets you switch branches without committing WIP test code

## When

- Rebase: updating feature branch with latest `main` (before PR)
- Cherry-pick: one fix needed on `main` and `release/1.2`
- Stash: urgent context switch mid-debugging

## Where

- Interactive rebase: `git rebase -i main` to squash fixup commits
- Stash stack: multiple stashes with `git stash list`

## Advantages

- Cleaner PR diffs after rebase + squash
- Stash preserves work without junk commits

## Disadvantages

- **Never rebase public/shared branches** — rewrites history others may have pulled
- Cherry-pick can duplicate commits if not tracked carefully

## Real-world examples

- Stash half-written spec, checkout `main` to reproduce production bug
- Cherry-pick locator fix from `main` onto `release/2.0`
- Rebase feature branch before PR to resolve conflicts once

## Industry usage

Many teams rebase locally; merge or squash on GitHub. Stash is universal for WIP saves.

## Best practices

- `git pull --rebase` on personal feature branches only
- Name stashes: `git stash push -m "WIP cart flaky investigation"`
- After cherry-pick, reference original SHA in commit message

## Common mistakes

- Rebasing after others pushed the same branch
- `git stash pop` on wrong branch losing changes — use `apply` first
- Cherry-picking merge commits (requires `-m`)

## Syntax

```bash
git rebase main
git rebase -i HEAD~3
git cherry-pick <commit-sha>
git stash
git stash push -m "message"
git stash list
git stash pop
git stash apply stash@{1}
```

## Example — stash and switch

```bash
# mid-edit on feature branch
git stash push -m "half-done POM refactor"
git checkout main
git pull origin main
# ... reproduce bug ...
git checkout feature/pom-refactor
git stash pop
```

## Practice exercises

1. Create three commits; interactive rebase to squash two into one.
2. Cherry-pick one commit to a new branch.
3. Stash, switch branches, pop — resolve any conflicts.

## Homework

Write team guidelines: when rebase is allowed vs merge-only policy.

## Interview questions

1. Rebase vs merge — trade-offs?
2. Why not rebase shared branches?
3. Difference between `stash pop` and `stash apply`?
