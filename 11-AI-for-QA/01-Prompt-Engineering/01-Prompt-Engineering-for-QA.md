# Prompt Engineering for QA

## What

**Prompt engineering** is crafting clear instructions so LLMs produce useful test ideas, code, reviews, or documentation — with verifiable output.

## Why

Vague prompts yield flaky test code and hallucinated APIs. Structured prompts save hours on boilerplate while keeping you accountable for correctness.

## When

- Generating test cases from user stories
- Explaining failures from trace logs
- Refactoring locators to semantic patterns

## Where

ChatGPT, Cursor, Copilot, Claude — same principles apply.

## Prompt anatomy (RTCF)

| Part | Purpose |
|------|---------|
| **Role** | "You are a senior SDET using Playwright JS" |
| **Task** | "Generate 5 edge-case tests for login" |
| **Context** | Paste AC, HTML snippet, error log |
| **Format** | "Output markdown table: ID, steps, expected" |

## Example prompt

```
Role: Senior QA automation engineer (Playwright JavaScript).
Task: List negative test cases for SauceDemo login.
Context: Fields username/password, error banner .error-message-container.
Format: Markdown table with ID, steps, expected result. No code yet.
Constraints: No hard-coded waits; use getByRole where possible.
```

## Advantages

- Faster brainstorming and scaffold code
- Consistent review checklists

## Disadvantages

- Hallucinated selectors and APIs
- Over-reliance skips learning

## Best practices

- Iterate: draft → run → feed errors back
- Ask for reasoning, then verify
- Never paste production secrets
- Version prompts in team wiki

## Common mistakes

- "Write all tests" without scope
- Accepting code without running it
- No mention of project conventions (POM, tags)

## Practice exercises

1. Write RTCF prompt for checkout test cases — compare two model outputs.
2. Refine a bad prompt through 3 iterations.

## Homework

Build a personal prompt library (10 prompts) for your stack.

## Interview questions

1. What makes a good QA prompt?
2. How do you validate AI-generated tests?
