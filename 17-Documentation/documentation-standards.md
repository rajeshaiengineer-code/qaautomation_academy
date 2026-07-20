# Documentation Standards

## Purpose

Every document in this academy should feel like part of one professional course — not a pile of notes.

## Status values

Use exactly one of:

| Status | Meaning |
|--------|---------|
| Scaffold | Structure + README only |
| In Progress | Partial content |
| Complete | Production-quality for that module/folder |

## Required README template

Every folder `README.md` must include these sections in order:

```markdown
# Title

## Learning objectives
- ...

## Prerequisites
- Links to prior modules/folders

## Status
**Scaffold | In Progress | Complete**

## What you will learn
Short paragraph.

## Structure
Code tree of this folder.

## How to navigate
Numbered path through this folder.

## Related modules
- Links

## Content landing
Phase N — what will be added later (if Scaffold)

## Checklist
- [ ] ...
```

## Required topic template

Every concept lesson should include:

1. **What** — definition
2. **Why** — motivation
3. **When** — situations to use
4. **Where** — where it appears in automation / stack
5. **Advantages**
6. **Disadvantages**
7. **Real-world examples**
8. **Industry usage**
9. **Best practices**
10. **Common mistakes**
11. **Practice exercises**
12. **Homework**
13. **Interview questions**

Also include where applicable:

- Syntax
- Code example (JavaScript first)
- TypeScript equivalent
- Playwright mapping
- Mermaid diagram
- Screenshot placeholder

## Daily roadmap day template

Each day file (JS / Playwright / Python tracks) should include:

- Learning objectives
- Theory
- Practical coding / session
- Examples
- Homework
- Mini assignment / mini project
- Revision
- Interview questions
- Best practices
- Common mistakes
- Real-world usage
- Automation usage (or Playwright mapping)
- Estimated time
- Resources
- Daily checklist
- Expected outcome

## Cross-linking rules

- Prefer relative links: `[Login page POM](../03-Playwright-POM-Framework/javascript/pages/README.md)`
- Do not paste large theory blocks that already exist elsewhere
- When referencing a concept, name its canonical module

## Diagrams

- Use Mermaid for flows, architecture, and sequences
- Keep node IDs camelCase / PascalCase without spaces
- Use image placeholders under `assets/` when a UI screenshot is required

## Assignments and interviews

- Module-local practice stays in that module (`14-Practice`, `16-Interview`, etc.)
- Aggregated banks live in `13-Assignments` and `14-Interview-Preparation` and should **link** to module content rather than fully duplicating explanations

## Tone

- Direct, mentor-like, industry-aware
- No fluff marketing inside lesson bodies
- Show mistakes and trade-offs honestly

## Related

- [architecture.md](architecture.md)
- [coding-standards.md](coding-standards.md)
- [../CONTRIBUTING.md](../CONTRIBUTING.md)
