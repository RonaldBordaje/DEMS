/**
 * Shared formatters and helpers
 */

export function formatWatts(w) {
  if (w >= 1000) return `${(w / 1000).toFixed(2)} kW`;
  return `${Math.round(w)} W`;
}

export function formatKwh(kwh) {
  return `${kwh.toFixed(3)} kWh`;
}

export function formatPeso(amount) {
  return `₱${amount.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function sanitizeNumber(value, fallback = 0, min = 0, max = Infinity) {
  const n = Number(value);
  if (isNaN(n) || !isFinite(n)) return fallback;
  return clamp(n, min, max);
}

export function sanitizeString(value, maxLength = 100) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength).replace(/[<>]/g, '');
}

export function getWattColor(watts) {
  if (watts < 100) return '#44FF88';
  if (watts < 200) return '#FFCC44';
  if (watts < 400) return '#FF8844';
  return '#FF2244';
}

export function getGradeColor(grade) {
  const colors = {
    S: '#00FFCC',
    A: '#44FF88',
    B: '#AAFF44',
    C: '#FFCC44',
    D: '#FF8844',
    F: '#FF2244',
  };
  return colors[grade] || '#FF6680';
}
