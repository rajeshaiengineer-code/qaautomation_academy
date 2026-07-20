# Combined API and UI Testing

## What
Use API for setup/assert backend; UI for user-visible verification in one suite.

## Why
10x faster setup; still validates what users see.

## When
Create order via API → open tracking page; delete user via API after UI signup test.

## Where
Same test file or shared fixtures linking `request` + `page`.

## Advantages
Minimal UI steps; stable data.

## Disadvantages
Skips UI validation of API-triggered flows if overused.

## Best practices
Document which layer owns which assertion; tag `@hybrid`.

## Common mistakes
API setup without verifying UI reflects change; wrong user session after API creates different user.

## Homework
Hybrid: API seed cart, UI checkout, API verify order status.

## Interview questions
1. What belongs in API vs UI layer?
2. Share auth between request and page?


## Examples

See `examples/` in this folder.
