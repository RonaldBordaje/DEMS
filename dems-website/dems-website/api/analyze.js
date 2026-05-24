// Vercel Serverless Function: /api/analyze
// Enhanced Meralco power analysis with server-side validation

export const config = {
  runtime: 'edge',
};

const MERALCO_RATE = 14.3496;

function sanitize(val, fallback, min = 0, max = 10000) {
  const n = Number(val);
  if (!isFinite(n) || isNaN(n)) return fallback;
  return Math.min(Math.max(n, min), max);
}

export default async function handler(req) {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const { config: hwConfig, power } = body || {};

  if (!hwConfig || !power) {
    return new Response(JSON.stringify({ error: 'Missing config or power data' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Sanitize inputs
  const idleW = sanitize(power.idle, 50, 1, 2000);
  const avgW = sanitize(power.average, 150, 1, 5000);
  const peakW = sanitize(power.peak, 300, 1, 10000);
  const hoursPerDay = sanitize(hwConfig.hoursPerDay, 8, 1, 24);
  const rate = sanitize(hwConfig.electricityRate, MERALCO_RATE, 1, 100);

  // Server-side Meralco calculations (authoritative)
  const calc = (watts) => {
    const kw = watts / 1000;
    const dailyKwh = kw * hoursPerDay;
    const monthlyCost = dailyKwh * 30 * rate;
    const yearlyCost = dailyKwh * 365 * rate;
    return {
      watts,
      dailyKwh: +(dailyKwh.toFixed(4)),
      monthlyKwh: +(dailyKwh * 30).toFixed(2),
      monthlyCost: +monthlyCost.toFixed(2),
      yearlyCost: +yearlyCost.toFixed(2),
      costPerHour: +(kw * rate).toFixed(4),
    };
  };

  const result = {
    server: true,
    validated: {
      idle: calc(idleW),
      average: calc(avgW),
      peak: calc(peakW),
    },
    rate,
    hoursPerDay,
    // Annual carbon footprint estimate (Philippine grid: ~0.71 kg CO2/kWh)
    carbonEstimate: {
      annualKg: +((avgW / 1000) * hoursPerDay * 365 * 0.71).toFixed(1),
      unit: 'kg CO₂/year',
      gridFactor: 0.71,
    },
    // Efficiency tier classification
    efficiencyTier: classifyEfficiency(avgW, hwConfig.deviceType),
    timestamp: new Date().toISOString(),
  };

  return new Response(JSON.stringify(result), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}

function classifyEfficiency(avgWatts, deviceType) {
  if (deviceType === 'laptop') {
    if (avgWatts < 20) return { tier: 'Ultra Efficient', grade: 'S', color: '#00FFCC' };
    if (avgWatts < 40) return { tier: 'Efficient', grade: 'A', color: '#44FF88' };
    if (avgWatts < 70) return { tier: 'Average', grade: 'B', color: '#FFCC44' };
    if (avgWatts < 100) return { tier: 'Heavy', grade: 'C', color: '#FF8844' };
    return { tier: 'Power Hungry', grade: 'D', color: '#FF4444' };
  } else {
    if (avgWatts < 100) return { tier: 'Ultra Efficient', grade: 'S', color: '#00FFCC' };
    if (avgWatts < 200) return { tier: 'Efficient', grade: 'A', color: '#44FF88' };
    if (avgWatts < 350) return { tier: 'Average', grade: 'B', color: '#FFCC44' };
    if (avgWatts < 500) return { tier: 'Heavy', grade: 'C', color: '#FF8844' };
    return { tier: 'Power Hungry', grade: 'D', color: '#FF4444' };
  }
}
