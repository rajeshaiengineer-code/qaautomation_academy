/**
 * File: weather.js
 * Purpose: Fake weather client (no key required) with async API shape.
 * Usage: node weather.js London
 */
export async function getWeather(city) {
  // Simulated service — replace with real API later
  await new Promise((r) => setTimeout(r, 50));
  if (!city) throw new Error('city required');
  return { city, tempC: 22, condition: 'Clear', source: 'simulated' };
}

const city = process.argv[2] || 'London';
console.log(await getWeather(city));
