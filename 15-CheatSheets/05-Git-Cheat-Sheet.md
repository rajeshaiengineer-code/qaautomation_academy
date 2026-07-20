# Git Cheat Sheet (Printable)

> Print-friendly one-page reference. Link to module for depth.

**Full module:** [09-Git-GitHub](../../09-Git-GitHub/README.md)

## Daily
```bash
git status
git add path
git commit -m "type: message"
git pull origin main
git push origin branch
```

## Branch
```bash
git switch -c feature/x
git merge feature/x
git branch -d feature/x
```

## Undo
- `git restore file` — discard working change
- `git reset --soft HEAD~1` — undo commit keep changes
- `git revert <sha>` — safe public undo

## Rebase & stash
```bash
git rebase main
git stash push -m "wip"
git stash pop
git cherry-pick <sha>
```

## Remote
`git fetch` · `git pull` · `git push -u origin branch`

## PR flow
Branch → push → PR → review → CI green → merge squash

## Tags
`git tag -a v1.0.0 -m "msg"` · `git push origin --tags`
