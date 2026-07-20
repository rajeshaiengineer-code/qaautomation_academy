# SQL Cheat Sheet (Printable)

> Print-friendly one-page reference. Link to module for depth.

**Full module:** [08-SQL-for-QA](../../08-SQL-for-QA/README.md)

## Query skeleton
```sql
SELECT col1, COUNT(*) FROM table
WHERE status = 'active'
GROUP BY col1
HAVING COUNT(*) > 1
ORDER BY col1 DESC
LIMIT 10;
```

## Joins
- `INNER JOIN` — match both
- `LEFT JOIN` — all left + matches
- `WHERE t.id IS NULL` — anti-join

## Filters
- `IN (...)` · `BETWEEN` · `LIKE 'QA%'` · `IS NULL`

## Aggregates
`COUNT` `SUM` `AVG` `MIN` `MAX` · `GROUP BY` · `HAVING`

## Subqueries & CTE
```sql
WITH recent AS (SELECT * FROM orders WHERE created_at > NOW()-INTERVAL 7 DAY)
SELECT * FROM recent;
```

## DML
`INSERT INTO` · `UPDATE ... SET` · `DELETE FROM`

## QA checks
- Row count: `SELECT COUNT(*)`
- Duplicates: `GROUP BY id HAVING COUNT(*)>1`
- Orphans: `LEFT JOIN ... WHERE child.id IS NULL`
