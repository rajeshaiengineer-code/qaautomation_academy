# Parallel Execution and Projects

## What
Playwright **projects** map to browsers/configs; **workers** parallelize tests within a project.

## Why
Run chromium+firefox+mobile; separate API vs UI projects with different timeouts and grep tags.

## When
Matrix CI; shard by project; tag `@smoke` project with fewer workers.

## Where
`playwright.config.js` → `projects: [...]`, `workers`, `fullyParallel`.

## Advantages
Isolated config per browser/role; `dependencies` between projects (setup → tests).

## Disadvantages
Too many workers on small CI machines causes OOM; shared env data races.

## Best practices
Use `test.describe.configure({ mode: 'serial' })` for dependent tests only.
Shard with `--shard=1/4` in CI.

## Common mistakes
Same storage file written by parallel workers; ignoring `dependencies` ordering.

## Homework
Config: setup project + chromium UI + api-only project.

## Interview questions
1. workers vs projects?
2. How run only smoke tagged tests?


## Examples

See `examples/` in this folder.
