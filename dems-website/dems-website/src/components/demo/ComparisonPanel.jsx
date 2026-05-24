import { useState } from 'react';
import { DEVICE_PROFILES } from '../../data/hardwareProfiles.js';
import { estimatePowerConsumption } from '../../utils/hardwareEstimator.js';
import { calculateMerallcoCost } from '../../utils/meralcoCalculator.js';
import { formatPeso } from '../../utils/formatters.js';
import { NeonButton } from '../ui/NeonButton.jsx';

const RATE = 14.3496;
const HOURS = 8;

export function ComparisonPanel() {
  const [profileA, setProfileA] = useState('Low-End Desktop');
  const [profileB, setProfileB] = useState('High-End Desktop');
  const [compared, setCompared] = useState(false);

  const profileKeys = Object.keys(DEVICE_PROFILES);

  const runComparison = () => setCompared(true);

  const getStats = (profileKey) => {
    const profile = DEVICE_PROFILES[profileKey];
    const power = estimatePowerConsumption(profile);
    const cost = calculateMerallcoCost(power.average, HOURS, RATE);
    return { profile, power, cost };
  };

  const a = getStats(profileA);
  const b = getStats(profileB);

  const diffMonthly = b.cost.monthly.cost - a.cost.monthly.cost;
  const diffWatts = b.power.average - a.power.average;

  return (
    <div className="card-cyber rounded-sm p-5">
      <h3 className="font-display text-sm font-bold text-neon-text mb-4">⚖️ Device Comparison</h3>

      {/* Profile selectors */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        {[
          { label: 'Device A', value: profileA, setter: setProfileA },
          { label: 'Device B', value: profileB, setter: setProfileB },
        ].map(({ label, value, setter }) => (
          <div key={label}>
            <label className="block font-mono-custom text-xs text-neon-muted uppercase tracking-widest mb-1">
              {label}
            </label>
            <select
              value={value}
              onChange={e => { setter(e.target.value); setCompared(false); }}
              className="w-full bg-neon-darker border border-neon-border text-neon-text font-mono-custom text-xs px-3 py-2 rounded-sm focus:border-neon-red focus:outline-none"
              aria-label={`Select ${label}`}
            >
              {profileKeys.map(k => (
                <option key={k} value={k}>{DEVICE_PROFILES[k].label}</option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <NeonButton variant="solid" size="sm" onClick={runComparison} className="w-full mb-5">
        Compare Devices
      </NeonButton>

      {/* Comparison table */}
      <div className="space-y-3">
        {[
          {
            label: 'Avg Power Draw',
            a: `${a.power.average}W`,
            b: `${b.power.average}W`,
            winner: a.power.average <= b.power.average ? 'a' : 'b',
          },
          {
            label: 'Peak Draw',
            a: `${a.power.peak}W`,
            b: `${b.power.peak}W`,
            winner: a.power.peak <= b.power.peak ? 'a' : 'b',
          },
          {
            label: 'Monthly Cost',
            a: formatPeso(a.cost.monthly.cost),
            b: formatPeso(b.cost.monthly.cost),
            winner: a.cost.monthly.cost <= b.cost.monthly.cost ? 'a' : 'b',
          },
          {
            label: 'Yearly Cost',
            a: formatPeso(a.cost.yearly.cost),
            b: formatPeso(b.cost.yearly.cost),
            winner: a.cost.yearly.cost <= b.cost.yearly.cost ? 'a' : 'b',
          },
        ].map(row => (
          <div key={row.label} className="grid grid-cols-3 gap-2 items-center">
            <span className="font-mono-custom text-xs text-neon-muted text-center col-span-1">{row.label}</span>
            <span
              className={`font-mono-custom text-xs font-bold text-center ${row.winner === 'a' ? 'text-green-400' : 'text-neon-text/60'}`}
            >
              {row.a} {row.winner === 'a' && '✓'}
            </span>
            <span
              className={`font-mono-custom text-xs font-bold text-center ${row.winner === 'b' ? 'text-green-400' : 'text-neon-text/60'}`}
            >
              {row.b} {row.winner === 'b' && '✓'}
            </span>
          </div>
        ))}
      </div>

      {/* Savings insight */}
      <div className={`mt-4 border-t border-neon-border pt-4 text-center rounded-sm p-3 ${diffMonthly > 0 ? 'bg-green-400/5' : 'bg-red-400/5'}`}>
        <p className="font-mono-custom text-xs text-neon-muted">Monthly cost difference</p>
        <p
          className="font-display text-xl font-black mt-1"
          style={{ color: diffMonthly <= 0 ? '#44FF88' : '#FF4444' }}
        >
          {diffMonthly <= 0 ? '−' : '+'}{formatPeso(Math.abs(diffMonthly))}
        </p>
        <p className="font-mono-custom text-xs text-neon-muted mt-1">
          {diffWatts > 0
            ? `Device B draws ${diffWatts}W more on average`
            : `Device B draws ${Math.abs(diffWatts)}W less on average`}
        </p>
      </div>

      <p className="font-mono-custom text-xs text-neon-muted/40 mt-3 text-center">
        Based on {HOURS}h/day · ₱{RATE}/kWh · 30 days/month
      </p>
    </div>
  );
}
