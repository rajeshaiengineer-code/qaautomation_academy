# DDL and DML Overview for QA

## What
CREATE, INSERT, UPDATE, DELETE — when QA uses each.

## Why
QA validates backend state, test data seeding, BI checks, and production support queries.

## When
After UI/API action — assert DB row; debug missing record; data setup for integration tests.

## Where
SQLite/PostgreSQL/MySQL clients; Python sqlite3; CI DB containers.

## Advantages
Ground truth oracle; catches UI/API lies.

## Disadvantages
Schema coupling; env access restrictions.

## Best practices
Read-only user in prod-like envs; parameterized queries; namespace test data.

## Common mistakes
SELECT * in prod; missing JOIN condition cartesian product; not committing in setup scripts.

## Homework
Write 5 queries against [practice schema](../05-Practice-Database/schema.sql).

## Interview questions
See [07-Interview](../07-Interview/README.md).
