# Python Cheat Sheet (Printable)

> Print-friendly one-page reference. Link to module for depth.

**Full module:** [07-Python-for-QA](../../07-Python-for-QA/README.md)

## Basics
- Indentation blocks · `def` · `if/elif/else` · `for` · `while`
- `list` `dict` `set` `tuple` · comprehensions `[x for x in a if cond]`

## Functions
- `*args` `**kwargs` · defaults · `lambda`
- Decorators `@fixture` · type hints `def f(x: int) -> str:`

## OOP
- `class Foo:` · `__init__` · `@staticmethod` · `@classmethod` · `@property`

## File & JSON
```python
with open('f.json') as f: data = json.load(f)
from pathlib import Path
```

## Pytest
```python
@pytest.fixture
@pytest.mark.parametrize('user', ['a','b'])
pytest -m smoke
```

## Async
`async def` · `await` · `asyncio.gather()`

## Common QA
- `requests.get` / Playwright Python sync API
- `faker` · `datetime` · `re.match`
