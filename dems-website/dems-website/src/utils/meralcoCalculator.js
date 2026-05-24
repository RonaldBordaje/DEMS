// Meralco Electricity Cost Calculator
// Based on official Meralco billing methodology

export const MERALCO_RATE = 14.3496; // ₱/kWh default (as of 2024)

/**
 * Calculate power consumption and Meralco costs
 * @param {number} watts - Total power consumption in Watts
 * @param {number} hoursPerDay - Daily usage hours
 * @param {number} rate - Electricity rate ₱/kWh
 */
export function calculateMerallcoCost(watts, hoursPerDay = 8, rate = MERALCO_RATE) {
  if (!watts || watts <= 0) return null;

  const kw = watts / 1000;

  // Daily consumption
  const dailyKwh = kw * hoursPerDay;
  const dailyCost = dailyKwh * rate;

  // Monthly (30 days)
  const monthlyKwh = dailyKwh * 30;
  const monthlyCost = dailyCost * 30;

  // Yearly (365 days)
  const yearlyKwh = dailyKwh * 365;
  const yearlyCost = dailyCost * 365;

  // Per hour
  const costPerHour = kw * rate;

  return {
    watts,
    kw: +kw.toFixed(4),
    hoursPerDay,
    rate,
    daily: {
      kwh: +dailyKwh.toFixed(4),
      cost: +dailyCost.toFixed(2),
    },
    monthly: {
      kwh: +monthlyKwh.toFixed(2),
      cost: +monthlyCost.toFixed(2),
    },
    yearly: {
      kwh: +yearlyKwh.toFixed(2),
      cost: +yearlyCost.toFixed(2),
    },
    perHour: {
      cost: +costPerHour.toFixed(4),
    },
  };
}

/**
 * Generate hourly cost data for chart (24-hour profile)
 */
export function generateHourlyProfile(idleWatts, avgWatts, peakWatts, rate = MERALCO_RATE) {
  const hours = Array.from({ length: 24 }, (_, h) => {
    let watts;
    if (h >= 0 && h < 6) watts = idleWatts; // sleep hours
    else if (h >= 6 && h < 9) watts = avgWatts; // morning
    else if (h >= 9 && h < 12) watts = peakWatts; // work peak
    else if (h >= 12 && h < 13) watts = avgWatts; // lunch
    else if (h >= 13 && h < 18) watts = peakWatts; // afternoon peak
    else if (h >= 18 && h < 21) watts = avgWatts; // evening
    else watts = idleWatts; // late night

    const kwh = (watts / 1000);
    const cost = kwh * rate;

    return {
      hour: `${h.toString().padStart(2, '0')}:00`,
      watts: Math.round(watts),
      cost: +cost.toFixed(4),
      kwh: +kwh.toFixed(4),
    };
  });

  return hours;
}

/**
 * Generate monthly cost projection for chart
 */
export function generateMonthlyProjection(monthlyKwh, rate = MERALCO_RATE) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  // Apply seasonal variance (Philippines climate) — summer months slightly higher due to cooling
  const seasonalFactors = [1.05, 1.03, 1.08, 1.12, 1.10, 1.02, 0.98, 0.97, 0.96, 0.98, 1.00, 1.02];

  return months.map((month, i) => ({
    month,
    kwh: +(monthlyKwh * seasonalFactors[i]).toFixed(2),
    cost: +(monthlyKwh * seasonalFactors[i] * rate).toFixed(2),
  }));
}

/**
 * Format currency in Philippine Peso
 */
export function formatPeso(amount) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
  }).format(amount);
}
