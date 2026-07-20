# Git Practice Exercises

## Overview

Hands-on drills for automation engineers. Use a throwaway repo or [GitHub Learning Lab](https://lab.github.com/).

## Prerequisites

- Completed [01-Basics](../01-Basics/) through [06-GitHub-Flow](../06-GitHub-Flow/)
- Local Git installed

## Exercise 1 — First repo (30 min)

1. `git init qa-git-practice`
2. Add `.gitignore` for Node: `node_modules/`, `.env`, `test-results/`
3. Three commits: README, sample test, config
4. Push to GitHub

**Success:** Remote shows linear history with three commits.

## Exercise 2 — Branching game (45 min)

1. Branch `feature/a` — add file `a.txt`
2. Branch `feature/b` from same base — add `b.txt`
3. Merge `a` to `main`, then merge `b` (no conflict)
4. Create `feature/c` — edit same line in README as another branch; merge both — **resolve conflict**

## Exercise 3 — Rebase and stash (45 min)

1. Make 3 messy commits on feature branch
2. `git rebase -i HEAD~3` — squash into one
3. Stash WIP, switch to `main`, pop stash

## Exercise 4 — Pull request (60 min)

1. Push feature branch
2. Open PR with template (summary + test plan)
3. Request review (peer or self-review checklist)
4. Squash merge

## Exercise 5 — Cherry-pick hotfix (30 min)

1. Commit fix on `main`
2. Create `release/1.0` from older tag
3. Cherry-pick fix onto release branch

## Exercise 6 — Release tag (20 min)

1. Tag `v0.1.0` on green `main`
2. Push tags; write release notes

## Self-assessment checklist

- [ ] I can explain staged vs unstaged
- [ ] I can branch, merge, and resolve conflicts
- [ ] I know when NOT to rebase
- [ ] I can open and merge a PR with CI
- [ ] I can tag a release

## Related modules

- [10-CI-CD](../../10-CI-CD/README.md) — Git triggers pipelines
- [13-Assignments](../../13-Assignments/README.md) — ongoing Git drills
