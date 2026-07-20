# Jenkins Overview for QA

## What

**Jenkins** is a self-hosted automation server running **pipelines** (Declarative or Scripted Groovy) on agents (nodes).

## Why

Enterprises often require on-prem CI with custom integrations, VPN access to staging, and long-lived agents with pre-installed browsers.

## When

- Legacy org standard
- Need custom hardware or isolated test networks
- Multi-repo orchestration with shared libraries

## Where

- Jenkinsfile in repo root
- Shared library for common Playwright steps
- Agent labels: `linux && playwright`

## Advantages

- Full control over infrastructure
- Massive plugin ecosystem
- Pipeline as code in Git

## Disadvantages

- Maintenance overhead (updates, security)
- Slower onboarding vs GitHub Actions

## Example Jenkinsfile snippet

```groovy
pipeline {
  agent { label 'playwright' }
  stages {
    stage('Install') {
      steps {
        sh 'npm ci'
        sh 'npx playwright install --with-deps'
      }
    }
    stage('Test') {
      steps {
        sh 'npx playwright test --grep @smoke'
      }
    }
  }
  post {
    always {
      junit 'results.xml'
      archiveArtifacts 'playwright-report/**'
    }
  }
}
```

## Best practices

- Use pipeline libraries for DRY install steps
- Parallel stages for browser matrix
- Clean workspace between runs

## Practice exercises

1. Map GitHub Actions sample to equivalent Jenkins stages.
2. List plugins needed: NodeJS, JUnit, HTML Publisher.

## Interview questions

1. Jenkins agent vs GitHub-hosted runner?
2. What is a Jenkinsfile?
3. How do you archive Playwright reports in Jenkins?
