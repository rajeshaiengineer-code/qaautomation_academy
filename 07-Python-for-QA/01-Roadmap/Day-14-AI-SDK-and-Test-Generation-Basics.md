# Day 14 — AI SDK and Test Generation Basics

## Learning objectives
- Master ai sdk and test generation basics for QA automation workflows
- Connect Python concepts to test frameworks (pytest, Playwright)

## Estimated time
4–5 hours

## Theory
using LLM APIs responsibly, prompt for test cases

## Practical coding
generate Gherkin from user story script stub

## Examples
```python
# Example skeleton — expand during study session
def example():
    assert True
```

## Homework
Extend today's practical into a standalone script under `practice/`.

## Mini assignment
Add one pytest test file demonstrating today's concept.

## Revision
Review key terms from theory section; explain aloud to a peer.

## Interview questions
1. How does this topic apply in pytest/Playwright Python?
2. Python vs JavaScript for this concept?
3. Common bug when beginners use ai sdk and test generation basics?

## Best practices
- Use venv per project
- Type hints on public functions (3.11+)
- Keep test data in JSON, not hard-coded in tests

## Common mistakes
- Skipping venv; mixing global packages
- Mutable default arguments in helpers
- Not using `if __name__ == '__main__':` in scripts

## Real-world usage
Python remains dominant in data-heavy QA, pytest ecosystems, and many Playwright Python codebases.

## Automation usage
Maps to pytest fixtures, Playwright Python page objects, and CI pipelines running `pytest --html=report.html`.

## Resources
- [Python docs](https://docs.python.org/3/)
- [pytest docs](https://docs.pytest.org/)

## Daily checklist
- [ ] Read theory
- [ ] Complete practical coding
- [ ] Submit homework script
- [ ] Answer 3 interview questions aloud

## Expected outcome
You can apply **AI SDK and Test Generation Basics** in a small QA automation script independently.
