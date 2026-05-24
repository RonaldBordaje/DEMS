import { PowerGauge } from './PowerGauge.jsx';
import { CostBreakdown } from './CostBreakdown.jsx';
import { UsageGraph } from './UsageGraph.jsx';
import { EfficiencyScore } from './EfficiencyScore.jsx';
import { ComparisonPanel } from './ComparisonPanel.jsx';
import { NeonButton } from '../ui/NeonButton.jsx';
import { formatWatts, formatPeso } from '../../utils/formatters.js';

export function AnalyticsDashboard({ result, onReset }) {
  const { power, costs, charts, recommendations, config, serverEnhancement } = result;

  const priorityColors = { high: '#FF4444', medium: '#FFCC44', low: '#44FF88' };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-black text-neon-text">
            Analysis <span className="text-neon-red">Complete</span>
          </h2>
          <p className="font-mono-custom text-xs text-neon-muted mt-1">
            {config.deviceType === 'laptop' ? '💻 Laptop' : '🖥️ Desktop'} ·{' '}
            {config.cpu} · Analyzed {new Date(result.timestamp).toLocaleTimeString()}
          </p>
        </div>
        <div className="flex gap-3">
          {serverEnhancement?.server && (
            <span className="font-mono-custom text-xs text-green-400/70 border border-green-400/20 px-2 py-1 rounded-sm">
              ✓ SERVER VALIDATED
            </span>
          )}
          <NeonButton variant="outline" size="sm" onClick={onReset}>
            ↺ New Scan
          </NeonButton>
        </div>
      </div>

      {/* Power gauges */}
      <div className="card-cyber rounded-sm p-6 mb-6">
        <h3 className="font-display text-sm font-bold text-neon-text mb-6 text-center">Power Consumption</h3>
        <div className="flex flex-col sm:flex-row justify-around items-center gap-8">
          <PowerGauge watts={power.idle} label="Idle" maxWatts={Math.max(power.peak * 1.2, 100)} size={140} />
          <div className="text-center">
            <PowerGauge watts={power.average} label="Average" maxWatts={Math.max(power.peak * 1.2, 100)} size={180} />
            <p className="font-mono-custom text-xs text-neon-muted mt-2">Typical workload</p>
          </div>
          <PowerGauge watts={power.peak} label="Peak" maxWatts={Math.max(power.peak * 1.2, 100)} size={140} />
        </div>
      </div>

      {/* Quick summary strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Daily Cost', value: formatPeso(costs.average.daily.cost), sub: `${costs.average.daily.kwh} kWh` },
          { label: 'Monthly Bill', value: formatPeso(costs.average.monthly.cost), sub: `${costs.average.monthly.kwh} kWh`, highlight: true },
          { label: 'Yearly Estimate', value: formatPeso(costs.average.yearly.cost), sub: `${costs.average.yearly.kwh} kWh` },
          { label: 'Cost / Hour', value: formatPeso(costs.average.perHour.cost), sub: `${config.electricityRate} ₱/kWh` },
        ].map(s => (
          <div key={s.label} className={`card-cyber rounded-sm p-4 text-center ${s.highlight ? 'border-neon-red/40' : ''}`}>
            <p className="font-mono-custom text-xs text-neon-muted uppercase tracking-wider mb-1">{s.label}</p>
            <p className={`font-display text-base sm:text-lg font-black ${s.highlight ? 'text-neon-red text-glow-red' : 'text-neon-text'}`}>
              {s.value}
            </p>
            <p className="font-mono-custom text-xs text-neon-muted/60 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
        <CostBreakdown costs={costs} config={config} serverData={serverEnhancement} />
        <EfficiencyScore power={power} serverData={serverEnhancement} />
      </div>

      {/* Usage charts */}
      <div className="mb-6">
        <UsageGraph hourlyData={charts.hourly} monthlyData={charts.monthly} />
      </div>

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="card-cyber rounded-sm p-5 mb-6">
          <h3 className="font-display text-sm font-bold text-neon-text mb-4">
            💡 Energy Saving Recommendations
          </h3>
          <div className="space-y-3">
            {recommendations.map((rec, i) => (
              <div
                key={i}
                className="flex gap-3 p-3 rounded-sm border"
                style={{ borderColor: `${priorityColors[rec.priority]}30`, background: `${priorityColors[rec.priority]}08` }}
              >
                <span className="text-xl flex-shrink-0" role="img" aria-hidden="true">{rec.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-display text-xs font-bold text-neon-text">{rec.title}</h4>
                    <span
                      className="font-mono-custom text-xs px-1.5 py-0.5 rounded-sm uppercase tracking-wider"
                      style={{ color: priorityColors[rec.priority], border: `1px solid ${priorityColors[rec.priority]}40` }}
                    >
                      {rec.priority}
                    </span>
                    {rec.savingsWatts && (
                      <span className="font-mono-custom text-xs text-green-400">
                        −{rec.savingsWatts}W potential
                      </span>
                    )}
                  </div>
                  <p className="font-body text-xs text-neon-muted mt-1 leading-relaxed">{rec.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Comparison panel */}
      <ComparisonPanel />

      {/* Footer note */}
      <div className="mt-6 text-center">
        <p className="font-mono-custom text-xs text-neon-muted/40">
          Estimates based on researched hardware TDP profiles · Actual consumption may vary ±15%
        </p>
        <p className="font-mono-custom text-xs text-neon-muted/40 mt-1">
          For real-time measurements, download the DEMS Desktop App
        </p>
      </div>
    </div>
  );
}
