# Contributing to QA Automation Academy

Thank you for helping build a professional, open-source learning academy for QA automation.

## Before you contribute

1. Read [17-Documentation/documentation-standards.md](17-Documentation/documentation-standards.md).
2. Read [17-Documentation/coding-standards.md](17-Documentation/coding-standards.md).
3. Read [17-Documentation/naming-conventions.md](17-Documentation/naming-conventions.md).
4. Follow the language policy in [17-Documentation/js-first-typescript-second.md](17-Documentation/js-first-typescript-second.md).
5. Check [17-Documentation/phase-plan.md](17-Documentation/phase-plan.md) so you do not duplicate work planned for another phase.

## Core rules

- **One canonical home per concept.** Explain deeply once; elsewhere, link back.
- **JavaScript first.** Teach and implement in JavaScript, then add TypeScript equivalents where applicable.
- **Every folder README** must include: learning objectives, prerequisites, navigation, related modules, and status.
- **Every topic** should cover: What, Why, When, Where, Advantages, Disadvantages, Real-world examples, Industry usage, Best practices, Common mistakes, Practice exercises, Homework, Interview questions.
- **Every code file** needs a file header: Purpose, Why this file exists, Usage, Best practices.
- Prefer **Mermaid** diagrams in Markdown over unexplained screenshots.
- Do not commit secrets, credentials, or generated report artifacts.

## Pull request process

1. Create a focused branch (`docs/phase-2-day-01`, `feat/pom-base-page`, etc.).
2. Keep PRs scoped to one module or one clear concern.
3. Update the module README status when content moves from Scaffold → In Progress → Complete.
4. Link related modules instead of copying theory.
5. Ensure relative Markdown links resolve from the file you edited.
6. Request review before merging into the main learning path.

## Adding a new lesson

Use this checklist:

- [ ] Placed in the correct module (see [folder-map.md](17-Documentation/folder-map.md))
- [ ] Follows naming conventions
- [ ] Includes the full topic template sections
- [ ] Links prerequisites and next steps
- [ ] Includes at least one runnable example when code is involved
- [ ] Adds or updates interview/practice items only in the designated folders
- [ ] Updates the module README structure list if a new folder/file was added

## Reporting issues

Open an issue with:

- Module path
- What is missing or incorrect
- Suggested fix (optional)
- Whether it blocks a learner path

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
