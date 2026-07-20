-- QA Practice Database Schema
-- E-commerce subset for learning joins, aggregates, and assertions

CREATE TABLE IF NOT EXISTS customers (
  customer_id INTEGER PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  full_name VARCHAR(255) NOT NULL,
  created_at DATE DEFAULT CURRENT_DATE,
  is_active BOOLEAN DEFAULT 1
);

CREATE TABLE IF NOT EXISTS products (
  product_id INTEGER PRIMARY KEY,
  sku VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  category VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS orders (
  order_id INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL,
  order_date DATE NOT NULL,
  status VARCHAR(50) NOT NULL,
  total_amount DECIMAL(10,2),
  FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);

CREATE TABLE IF NOT EXISTS order_items (
  order_item_id INTEGER PRIMARY KEY,
  order_id INTEGER NOT NULL,
  product_id INTEGER NOT NULL,
  quantity INTEGER NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(order_id),
  FOREIGN KEY (product_id) REFERENCES products(product_id)
);

INSERT INTO customers (customer_id, email, full_name, is_active) VALUES
  (1, 'alice@example.com', 'Alice QA', 1),
  (2, 'bob@example.com', 'Bob Tester', 1),
  (3, 'inactive@example.com', 'Inactive User', 0);

INSERT INTO products (product_id, sku, name, price, category) VALUES
  (1, 'SKU-001', 'Playwright Course', 49.99, 'education'),
  (2, 'SKU-002', 'API Testing Book', 29.99, 'education'),
  (3, 'SKU-003', 'Mouse Pad', 9.99, 'merch');

INSERT INTO orders (order_id, customer_id, order_date, status, total_amount) VALUES
  (100, 1, '2025-01-15', 'completed', 79.98),
  (101, 1, '2025-02-01', 'pending', 9.99),
  (102, 2, '2025-02-10', 'cancelled', 49.99);

INSERT INTO order_items (order_item_id, order_id, product_id, quantity, unit_price) VALUES
  (1, 100, 1, 1, 49.99),
  (2, 100, 2, 1, 29.99),
  (3, 101, 3, 1, 9.99),
  (4, 102, 1, 1, 49.99);
