import { getGradeColor } from '../../utils/formatters.js';

export function EfficiencyScore({ power, serverData }) {
  const { efficiency } = power;
  const grade = efficiency?.label?.grade || efficiency?.grade || 'B';
  const label = efficiency?.label?.label || efficiency?.label || 'Average';
  const color = getGradeColor(grade);

  const serverTier = serverData?.efficiencyTier;
  const serverPercentile = serverData?.percentile;

  const breakdownItems = [
    { label: 'CPU TDP', value: `${power.breakdown.cpu.tdp}W`, note: 'Thermal Design Power' },
    { label: 'GPU TDP', value: power.breakdown.gpu.tdp > 0 ? `${power.breakdown.gpu.tdp}W` : 'Integrated', note: 'Discrete GPU draw' },
    { label: 'RAM Draw', value: `${power.breakdown.ram.watts}W`, note: `${power.breakdown.ram.sticks}× ${power.breakdown.ram.type}` },
    { label: 'Storage', value: `${power.breakdown.storage.watts}W`, note: power.breakdown.storage.type },
    { label: 'Display', value: `${power.breakdown.monitor.watts}W`, note: power.breakdown.monitor.type },
    { label: 'Misc/Board', value: `${power.breakdown.misc.watts}W`, note: 'Chipset, fans, USB' },
  ];

  return (
    <div className="card-cyber rounded-sm p-5">
      <h3 className="font-display text-sm font-bold text-neon-text mb-4">Efficiency Score</h3>

      {/* Grade display */}
      <div className="flex items-center gap-6 mb-5">
        <div
          className="w-20 h-20 rounded-sm flex items-center justify-center font-display text-5xl font-black flex-shrink-0"
          style={{
            color,
            border: `2px solid ${color}`,
            boxShadow: `0 0 20px ${color}50`,
            background: `${color}10`,
          }}
          aria-label={`Efficiency grade: ${grade}`}
        >
          {grade}
        </div>
        <div>
          <p className="font-display text-base font-bold" style={{ color }}>{label}</p>
          {serverTier && (
            <p className="font-mono-custom text-xs mt-1" style={{ color: serverTier.color }}>
              {serverTier.tier}
            </p>
          )}
          {serverPercentile && (
            <p className="font-mono-custom text-xs text-neon-muted mt-1">
              More efficient than {serverPercentile}% of similar devices
            </p>
          )}
          <p className="font-mono-custom text-xs text-neon-muted mt-1">
            PSU: {power.breakdown.psu.label}
          </p>
        </div>
      </div>

      {/* Watt bars */}
      <div className="space-y-2 mb-5">
        {[
          { label: 'Idle', watts: power.idle, color: '#44FF88' },
          { label: 'Average', watts: power.average, color: '#FFCC44' },
          { label: 'Peak', watts: power.peak, color: '#FF4444' },
        ].map(({ label, watts, color: c }) => {
          const maxWatts = Math.max(power.peak, 10);
          const pct = Math.min((watts / maxWatts) * 100, 100);
          return (
            <div key={label}>
              <div className="flex justify-between mb-1">
                <span className="font-mono-custom text-xs text-neon-muted">{label}</span>
                <span className="font-mono-custom text-xs font-bold" style={{ color: c }}>{watts}W</span>
              </div>
              <div className="h-1.5 rounded-full bg-neon-darker overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${pct}%`, background: c, boxShadow: `0 0 6px ${c}80` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Component breakdown */}
      <div className="border-t border-neon-border pt-4">
        <p className="font-mono-custom text-xs text-neon-muted uppercase tracking-widest mb-3">Component Breakdown</p>
        <div className="space-y-1.5">
          {breakdownItems.map(item => (
            <div key={item.label} className="flex justify-between items-center">
              <div>
                <span className="font-mono-custom text-xs text-neon-muted">{item.label}</span>
                <span className="font-mono-custom text-xs text-neon-muted/40 ml-2">({item.note})</span>
              </div>
              <span className="font-mono-custom text-xs text-neon-text/80 font-bold">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
