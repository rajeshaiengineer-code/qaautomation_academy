#!/usr/bin/env bash
# Build and run Playwright tests in Docker
docker build -f Dockerfile.example -t pw-tests .
docker run --rm -v "$(pwd)/test-results:/app/test-results" pw-tests
