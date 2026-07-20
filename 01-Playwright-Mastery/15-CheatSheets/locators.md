# Locators Cheat Sheet

- getByRole / getByText / getByLabel / getByPlaceholder / getByTestId
- locator.filter({ hasText })
- Prefer user-facing locators over CSS/XPath
- Chain: page.getByRole("listitem").filter({hasText}).getByRole("button")
