# Advanced Playwright — Interview Questions (40)

## Fixtures & lifecycle (1–10)
1. Test-scoped vs worker-scoped fixture?
2. What happens if fixture throws before `use()`?
3. How chain fixtures (A depends on B)?
4. `{ option: true }` fixture use case?
5. Custom fixture vs beforeEach — when prefer each?
6. globalSetup vs project dependency setup?
7. How pass env from setup to tests?
8. Teardown order on failure?
9. Auto-fixture vs manual import pattern?
10. How inject POM via fixtures?

## Parallelism & config (11–20)
11. workers setting — how chosen?
12. fullyParallel true implications?
13. test.describe serial mode when?
14. Shard CI `--shard=2/5` purpose?
15. grep / grepInvert for tags?
16. retries in CI vs local?
17. timeout hierarchy (test, expect, action)?
18. Multiple browsers — same storageState risks?
19. Project dependencies execution order?
20. How disable parallel for one file?

## Contexts & hybrid (21–28)
21. browser.newContext isolation guarantees?
22. Share storage between API and UI?
23. Hybrid test anti-patterns?
24. Multi-tab vs multi-context?
25. When close context explicitly?
26. incognito-like testing approach?
27. Permission grants per context?
28. geolocation/locale per project?

## Artifacts & ops (29–40)
29. trace:on-first-retry vs retain-on-failure?
30. Open trace locally command?
31. Video size reduction strategies?
32. Screenshot fullPage vs viewport?
33. Docker Playwright image benefit?
34. Version pin npm vs Docker mismatch symptom?
35. a11y automation coverage % industry estimate?
36. axe serious vs critical violations?
37. Perf threshold flake mitigation?
38. CI artifact upload best practice?
39. Debugging OOM in parallel CI?
40. When split repo UI vs API tests?
