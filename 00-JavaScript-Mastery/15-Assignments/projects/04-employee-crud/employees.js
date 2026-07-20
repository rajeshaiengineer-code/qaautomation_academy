/**
 * File: employees.js
 * Purpose: CRUD over an in-memory employee collection.
 * Usage: node employees.js
 */
const db = new Map();

export function create(employee) {
  if (!employee.id) throw new Error('id required');
  db.set(employee.id, { ...employee });
  return db.get(employee.id);
}
export function read(id) { return db.get(id) || null; }
export function update(id, patch) {
  const cur = read(id);
  if (!cur) throw new Error('missing');
  const next = { ...cur, ...patch, id };
  db.set(id, next);
  return next;
}
export function remove(id) { return db.delete(id); }
export function list() { return [...db.values()]; }

create({ id: 1, name: 'Ada', role: 'SDET' });
update(1, { role: 'Staff SDET' });
console.log(list());
remove(1);
console.log('after remove', list());
