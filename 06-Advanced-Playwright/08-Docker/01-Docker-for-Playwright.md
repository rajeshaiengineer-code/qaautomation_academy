# Docker for Playwright

## What
Container image with browsers preinstalled for consistent CI and local runs.

## Why
"Works on my machine" → same image everywhere.

## When
CI pipelines; dev onboarding without local browser install.

## Where
`Dockerfile` using `mcr.microsoft.com/playwright` base; `docker run` with volume mount for reports.

## Advantages
Reproducible; matches Playwright version to browser builds.

## Disadvantages
Image size; slower cold start; file permission quirks on volumes.

## Best practices
Pin Playwright version in Dockerfile; mount `test-results` out; use `--ipc=host` if needed.

## Common mistakes
Version mismatch npm vs Docker image; running as root without fixing report permissions.

## Homework
Build and run Dockerfile sample against one spec.

## Interview questions
1. Why official Playwright image?
2. How pass env vars into container?


## Examples

See `examples/` in this folder.
