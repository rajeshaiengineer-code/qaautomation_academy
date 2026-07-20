# Docker in CI for Playwright

## What

**Docker** packages OS, Node, browsers, and dependencies into an immutable **image** run as **containers** in CI.

## Why

"Works on my machine" disappears — CI and local use the same Playwright base image.

## When

- Complex deps or corporate base images
- Running tests against dockerized app + test container
- Jenkins/K8s agents

## Where

- Official: `mcr.microsoft.com/playwright:v1.49.0-jammy`
- Custom Dockerfile extending official image

## Example Dockerfile

```dockerfile
FROM mcr.microsoft.com/playwright:v1.49.0-jammy
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["npx", "playwright", "test"]
```

## Docker Compose (app + tests)

```yaml
services:
  app:
    build: ./app
    ports: ["3000:3000"]
  tests:
    build: ./tests
    depends_on: [app]
    environment:
      BASE_URL: http://app:3000
```

## Best practices

- Pin Playwright image version to match `package.json`
- Multi-stage builds to shrink image
- Do not run as root in production images

## Practice exercises

1. Run sample workflow using Docker locally: `docker build && docker run`.
2. Compare image size with/without cache mount.

## Interview questions

1. Why use Playwright Docker image in CI?
2. Container vs VM for test isolation?
