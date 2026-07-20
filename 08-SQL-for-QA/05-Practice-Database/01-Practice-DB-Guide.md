# Practice Database Guide

## Setup
```bash
sqlite3 qa_practice.db < schema.sql
sqlite3 qa_practice.db "SELECT * FROM customers;"
```

## Suggested queries
1. Active customers count
2. Total revenue completed orders
3. Products never ordered
4. Customer order history join
5. Pending orders with customer email

## QA usage
Assert row exists after API creates order; verify soft-delete flags; compare UI total vs SUM(order_items).
