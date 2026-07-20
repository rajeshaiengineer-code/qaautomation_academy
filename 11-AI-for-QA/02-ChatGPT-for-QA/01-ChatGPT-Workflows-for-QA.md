# ChatGPT Workflows for QA

## What

Using ChatGPT (or similar chat LLMs) for test design, data generation, regex, SQL, and explaining stack traces.

## Why

Quick ideation and documentation when you already know how to verify answers.

## Workflows

### 1 — Test case expansion
Paste user story → ask for equivalence partitions + boundary values → map to [02-Industry-Test-Cases](../../02-Industry-Test-Cases/README.md).

### 2 — Failure analysis
Paste Playwright error + snippet → ask for top 3 root causes and fix options → apply and re-run.

### 3 — Test data
"Generate 10 valid/invalid email pairs as JSON for parameterized tests."

### 4 — API contract check
Paste OpenAPI fragment → ask for negative tests and status codes.

## Example

```
Here is a Playwright failure:
Error: strict mode violation: getByRole('button') resolved to 2 elements

Code:
await page.getByRole('button', { name: 'Submit' }).click();

Suggest 3 locator fixes following Playwright best practices. Prefer getByRole/getByTestId.
```

## Best practices

- Use Custom GPTs with your coding standards uploaded
- Export useful threads to team Confluence
- Cross-check API names against official docs

## Practice exercises

1. Generate boundary tests for a password field (8–128 chars, 1 upper, 1 digit).
2. Paste a real trace summary; get ranked hypotheses.

## Interview questions

1. How would you use ChatGPT without compromising quality?
2. Risks of AI-generated test data in regulated industries?
