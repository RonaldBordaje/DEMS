// Vercel Serverless Function: /api/efficiency
// Computes detailed efficiency score and comparison benchmarks

export const config = { runtime: 'edge' };

export default async function handler(req) {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });
  }

  let body;
  try { body = await req.json(); } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON' }), { status: 400 });
  }

  const { avgWatts, deviceType, era } = body;

  if (!avgWatts || !deviceType) {
    return new Response(JSON.stringify({ error: 'Missing required fields' }), { status: 400 });
  }

  const watts = Math.min(Math.max(Number(avgWatts) || 150, 1), 5000);

  // Benchmark averages by device type (Philippine usage data, 2024)
  const benchmarks = {
    laptop: { ultraLow: 15, low: 30, avg: 55, high: 90, ultra: 130 },
    desktop: { ultraLow: 60, low: 120, avg: 220, high: 380, ultra: 550 },
  };

  const bench = benchmarks[deviceType] || benchmarks.desktop;

  // Percentile ranking vs all devices of same type
  let percentile;
  if (watts <= bench.ultraLow) percentile = 95;
  else if (watts <= bench.low) percentile = 80;
  else if (watts <= bench.avg) percentile = 60;
  else if (watts <= bench.high) percentile = 35;
  else if (watts <= bench.ultra) percentile = 15;
  else percentile = 5;

  // Monthly savings vs average
  const avgDevice = bench.avg;
  const diffWatts = avgDevice - watts;
  const MERALCO_RATE = 14.3496;
  const monthlySavings = +((diffWatts / 1000) * 8 * 30 * MERALCO_RATE).toFixed(2);

  return new Response(JSON.stringify({
    watts,
    deviceType,
    percentile,
    rank: `Top ${100 - percentile}% most efficient ${deviceType}s`,
    monthlySavingsVsAverage: monthlySavings,
    benchmarks: bench,
    era: era || 'unknown',
    timestamp: new Date().toISOString(),
  }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}
