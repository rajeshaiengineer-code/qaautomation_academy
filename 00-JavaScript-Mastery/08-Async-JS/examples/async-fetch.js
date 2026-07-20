/**
 * File: async-fetch.js
 * Purpose: async/await + fetch against a public API.
 * Usage: node async-fetch.js
 * Note: Requires network.
 */
async function getPost(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

const data = await getPost(1);
console.log(data.id, data.title);
