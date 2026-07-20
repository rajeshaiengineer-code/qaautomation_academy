/**
 * File: todo.js
 * Purpose: In-memory todo list with add/complete/list.
 * Usage: node todo.js
 */
const todos = [];

export function add(title) {
  const item = { id: todos.length + 1, title, done: false };
  todos.push(item);
  return item;
}

export function complete(id) {
  const item = todos.find((t) => t.id === id);
  if (!item) throw new Error('Not found');
  item.done = true;
  return item;
}

export function list() {
  return [...todos];
}

add('Learn JS');
add('Learn Playwright');
complete(1);
console.log(list());
