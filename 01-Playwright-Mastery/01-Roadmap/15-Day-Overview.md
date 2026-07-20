# 15-Day Playwright Mastery Roadmap

Status: **Complete**

Study 4–6 hours/day. Complete each day's checklist before advancing. Every day uses JavaScript first; TypeScript equivalents are noted briefly where helpful. Practical work leans on [SauceDemo](https://www.saucedemo.com) as the shared target application.

| Day | Title | Primary concept folder |
|----:|-------|----------------|
| 01 | [Install & First Test](./Day-01-Install-and-First-Test.md) | [`../02-Getting-Started/`](../02-Getting-Started/README.md) |
| 02 | [Config & Projects](./Day-02-Config-and-Projects.md) | [`../10-Config-Parallel/`](../10-Config-Parallel/README.md) |
| 03 | [Locators](./Day-03-Locators.md) | [`../03-Locators/`](../03-Locators/README.md) |
| 04 | [Actions & Navigation](./Day-04-Actions-and-Navigation.md) | [`../04-Actions/`](../04-Actions/README.md) |
| 05 | [Assertions & Auto-Waiting](./Day-05-Assertions-and-Auto-Waiting.md) | [`../05-Assertions/`](../05-Assertions/README.md) |
| 06 | [Fixtures & Hooks](./Day-06-Fixtures-and-Hooks.md) | [`../06-Fixtures-Hooks/`](../06-Fixtures-Hooks/README.md) |
| 07 | [Auth & Storage State](./Day-07-Auth-and-Storage-State.md) | [`../07-Auth-Storage/`](../07-Auth-Storage/README.md) |
| 08 | [Network Interception & API](./Day-08-Network-Interception-and-API.md) | [`../08-Network-API/`](../08-Network-API/README.md) |
| 09 | [Screenshots, Video, Tracing & Reporting](./Day-09-Screenshots-Video-Tracing-and-Reporting.md) | [`../09-Reporting-Debug/`](../09-Reporting-Debug/README.md) |
| 10 | [Parallel, Retries, Tags & Annotations](./Day-10-Parallel-Retries-Tags-and-Annotations.md) | [`../10-Config-Parallel/`](../10-Config-Parallel/README.md) |
| 11 | [Frames, Tabs, Mouse & Keyboard](./Day-11-Frames-Tabs-Mouse-and-Keyboard.md) | [`../11-Advanced-UI/`](../11-Advanced-UI/README.md) |
| 12 | [Drag, Drop, Upload & Download](./Day-12-Drag-Drop-Upload-and-Download.md) | [`../11-Advanced-UI/`](../11-Advanced-UI/README.md) |
| 13 | [Data-Driven & Visual Basics](./Day-13-Data-Driven-and-Visual-Basics.md) | [`../11-Advanced-UI/`](../11-Advanced-UI/README.md) |
| 14 | [Mini E2E SauceDemo Suite](./Day-14-Mini-E2E-SauceDemo-Suite.md) | [`../12-Practice/`](../12-Practice/README.md) |
| 15 | [Revision, Interview Bridge, Path to POM](./Day-15-Revision-Interview-Bridge-to-POM.md) | [`../14-Interview/`](../14-Interview/README.md) |

## Path diagram

```mermaid
flowchart LR
  d1[Day01_Install] --> d3[Day03_Locators]
  d3 --> d4[Day04_Actions]
  d4 --> d5[Day05_Assertions]
  d5 --> d6[Day06_Fixtures]
  d6 --> d7[Day07_Auth]
  d7 --> d8[Day08_Network]
  d8 --> d9[Day09_Reporting]
  d9 --> d10[Day10_Parallel]
  d10 --> d11[Day11_Frames]
  d11 --> d12[Day12_DragDrop]
  d12 --> d13[Day13_DataDriven]
  d13 --> d14[Day14_MiniSuite]
  d14 --> d15[Day15_Bridge]
```

## Week grouping

| Week | Days | Theme |
|------|------|-------|
| Week 1 | 01–05 | Setup, locators, actions, assertions |
| Week 2 | 06–10 | Fixtures, auth, network, reporting, parallelism |
| Week 3 | 11–15 | Advanced UI interactions, data/visual testing, capstone, interview bridge |

## How to use

1. Open the day file and read Theory before touching code.
2. Do the Practical Session hands-on against SauceDemo.
3. Finish Homework and the Mini Project the same day — don't let them stack up.
4. Skim the linked concept-folder lessons for deeper reference.
5. On Day 15, drill the interview bank in [`../14-Interview/`](../14-Interview/README.md) and preview [`03-Playwright-POM-Framework`](../../03-Playwright-POM-Framework/README.md).

## Related

- [01-Playwright-Mastery README](../README.md)
- [17-Documentation standards](../../17-Documentation/README.md)
- [LEARNING-ROADMAP.md](../../LEARNING-ROADMAP.md)
