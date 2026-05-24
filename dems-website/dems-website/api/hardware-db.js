// Vercel Serverless Function: /api/hardware-db
// Returns hardware TDP data for a given component name

export const config = { runtime: 'edge' };

// Inline DB subset for edge function (cannot import from src/)
const CPU_TDP = {
  'Intel Core i5-8250U': 15, 'Intel Core i7-8550U': 15,
  'Intel Core i5-10210U': 15, 'Intel Core i7-10750H': 45,
  'Intel Core i9-13900K': 125, 'AMD Ryzen 5 3600': 65,
  'AMD Ryzen 7 5800X': 105, 'AMD Ryzen 9 7950X': 170,
};

const GPU_TDP = {
  'NVIDIA GeForce RTX 4090': 450, 'NVIDIA GeForce RTX 4080': 320,
  'NVIDIA GeForce RTX 3080': 320, 'NVIDIA GeForce GTX 1060': 120,
  'AMD Radeon RX 7900 XTX': 355, 'AMD Radeon RX 6800 XT': 300,
};

export default async function handler(req) {
  if (req.method !== 'GET') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });
  }

  const url = new URL(req.url);
  const component = url.searchParams.get('component');
  const type = url.searchParams.get('type'); // 'cpu' | 'gpu'

  if (!component || !type) {
    return new Response(JSON.stringify({ error: 'Missing component or type' }), { status: 400 });
  }

  const db = type === 'cpu' ? CPU_TDP : GPU_TDP;
  const tdp = db[component];

  if (tdp === undefined) {
    return new Response(JSON.stringify({ found: false, component, type }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify({ found: true, component, type, tdp }), {
    status: 200,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=3600' },
  });
}
