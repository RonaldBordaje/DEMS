import { formatPeso, formatWatts } from '../../utils/formatters.js';

export function CostBreakdown({ costs, config, serverData }) {
  const { average: cost } = costs;
  if (!cost) return null;

  const rows = [
    { label: 'Electricity Rate', value: `₱${config.electricityRate}/kWh`, highlight: false },
    { label: 'Daily Usage', value: `${config.hoursPerDay} hours/day`, highlight: false },
    { label: 'Average Draw', value: formatWatts(cost.watts), highlight: false },
    { label: 'Daily Consumption', value: `${cost.daily.kwh} kWh`, highlight: false },
    { label: 'Daily Cost', value: formatPeso(cost.daily.cost), highlight: true },
    { label: 'Monthly Consumption', value: `${cost.monthly.kwh} kWh`, highlight: false },
    { label: 'Monthly Bill', value: formatPeso(cost.monthly.cost), highlight: true },
    { label: 'Yearly Consumption', value: `${cost.yearly.kwh} kWh`, highlight: false },
    { label: 'Yearly Estimate', value: formatPeso(cost.yearly.cost), highlight: true },
    { label: 'Cost Per Hour', value: formatPeso(cost.perHour.cost), highlight: false },
  ];

  return (
    <div className="card-cyber rounded-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-sm font-bold text-neon-text">Meralco Billing Estimate</h3>
        <span className="font-mono-custom text-xs text-neon-red/60 border border-neon-red/20 px-2 py-0.5 rounded-sm">
          AVERAGE LOAD
        </span>
      </div>

      {/* Formula explanation */}
      <div className="bg-neon-darker border border-neon-border rounded-sm px-4 py-2 mb-4 font-mono-custom text-xs text-neon-muted">
        <span className="text-neon-red">Formula: </span>
        Cost = (Watts ÷ 1000) × Hours × ₱/kWh
      </div>

      {/* Bill table */}
      <div className="space-y-1.5" role="table" aria-label="Meralco cost breakdown">
        {rows.map(row => (
          <div
            key={row.label}
            className={`flex justify-between items-center py-1.5 px-3 rounded-sm ${row.highlight ? 'bg-neon-red/10 border border-neon-red/20' : ''}`}
            role="row"
          >
            <span className="font-mono-custom text-xs text-neon-muted" role="cell">{row.label}</span>
            <span
              className={`font-mono-custom text-xs font-bold ${row.highlight ? 'text-neon-red' : 'text-neon-text/80'}`}
              role="cell"
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>

      {/* Carbon footprint from server */}
      {serverData?.carbonEstimate && (
        <div className="mt-4 border-t border-neon-border pt-4">
          <p className="font-mono-custom text-xs text-neon-muted uppercase tracking-widest mb-2">Carbon Footprint</p>
          <div className="flex justify-between">
            <span className="font-mono-custom text-xs text-neon-muted">Annual CO₂ Estimate</span>
            <span className="font-mono-custom text-xs text-orange-400 font-bold">
              {serverData.carbonEstimate.annualKg} kg/year
            </span>
          </div>
          <p className="font-mono-custom text-xs text-neon-muted/50 mt-1">
            Grid factor: {serverData.carbonEstimate.gridFactor} kg CO₂/kWh (PH grid)
          </p>
        </div>
      )}

      {/* Idle vs Peak comparison */}
      <div className="mt-4 border-t border-neon-border pt-4 grid grid-cols-2 gap-3">
        <div className="text-center">
          <p className="font-mono-custom text-xs text-neon-muted mb-1">At Idle</p>
          <p className="font-display text-sm font-bold text-green-400">{formatPeso(costs.idle.monthly.cost)}</p>
          <p className="font-mono-custom text-xs text-neon-muted/60">/month</p>
        </div>
        <div className="text-center">
          <p className="font-mono-custom text-xs text-neon-muted mb-1">At Peak Load</p>
          <p className="font-display text-sm font-bold text-red-400">{formatPeso(costs.peak.monthly.cost)}</p>
          <p className="font-mono-custom text-xs text-neon-muted/60">/month</p>
        </div>
      </div>

      <p className="font-mono-custom text-xs text-neon-muted/40 mt-4 text-center">
        * Estimates based on component TDP profiles. Actual bills may vary.
      </p>
    </div>
  );
}
