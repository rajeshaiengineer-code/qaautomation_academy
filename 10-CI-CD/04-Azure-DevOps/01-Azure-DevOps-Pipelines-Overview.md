# Azure DevOps Pipelines Overview

## What

**Azure DevOps (ADO)** provides repos, boards, pipelines, and test plans. **YAML pipelines** run on Microsoft-hosted or self-hosted agents.

## Why

Common in .NET enterprises; integrates with Azure Test Plans and Active Directory.

## When

- Org standardized on Microsoft stack
- Need linked work items and test case management

## Where

- `azure-pipelines.yml` in repo
- Variable groups for secrets
- Test results published to ADO Tests tab

## Example YAML

```yaml
trigger:
  - main

pool:
  vmImage: ubuntu-latest

steps:
  - task: NodeTool@0
    inputs:
      versionSpec: '20.x'
  - script: npm ci
  - script: npx playwright install --with-deps
  - script: npx playwright test
    env:
      CI: true
  - task: PublishPipelineArtifact@1
    condition: failed()
    inputs:
      targetPath: playwright-report
      artifact: playwright-report
```

## Best practices

- Use variable groups for `BASE_URL`, credentials
- Publish JUnit via `playwright.config` reporter `junit`
- Link pipeline to board work items

## Practice exercises

1. Compare ADO triggers to GitHub Actions `on:` block.
2. Document where secrets live in ADO vs GitHub.

## Interview questions

1. ADO pipeline vs release pipeline?
2. How are test results surfaced in ADO?
