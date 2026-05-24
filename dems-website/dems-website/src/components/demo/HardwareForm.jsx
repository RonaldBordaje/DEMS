import { useState } from 'react';
import { NeonButton } from '../ui/NeonButton.jsx';
import { DEVICE_PROFILES, CPU_DATABASE, GPU_DATABASE, RAM_POWER, STORAGE_POWER, MONITOR_POWER, PSU_EFFICIENCY } from '../../data/hardwareProfiles.js';
import { sanitizeNumber } from '../../utils/formatters.js';

export function HardwareForm({ deviceType, scanData, config, onConfigChange, onAnalyze, isAnalyzing }) {
  const [tab, setTab] = useState('quick');

  const cpuOptions = Object.keys(CPU_DATABASE).filter(k => {
    const cpuData = CPU_DATABASE[k];
    if (deviceType === 'laptop') return cpuData.tdp <= 65;
    return cpuData.tdp > 20;
  });

  const gpuOptions = Object.keys(GPU_DATABASE);
  const ramTypes = Object.keys(RAM_POWER);
  const storageTypes = Object.keys(STORAGE_POWER);
  const monitorTypes = Object.keys(MONITOR_POWER);
  const psuTypes = Object.keys(PSU_EFFICIENCY);

  const profileOptions = Object.entries(DEVICE_PROFILES)
    .filter(([, p]) => p.deviceType === deviceType);

  const applyProfile = (profileKey) => {
    const profile = DEVICE_PROFILES[profileKey];
    if (!profile) return;
    onConfigChange({
      ...profile,
      hoursPerDay: config.hoursPerDay,
      electricityRate: config.electricityRate,
    });
  };

  const Field = ({ label, id, children }) => (
    <div>
      <label htmlFor={id} className="block font-mono-custom text-xs text-neon-muted uppercase tracking-widest mb-1">
        {label}
      </label>
      {children}
    </div>
  );

  const Select = ({ id, value, onChange, options }) => (
    <select
      id={id}
      value={value}
      onChange={e => onChange(e.target.value)}
      className="w-full bg-neon-darker border border-neon-border text-neon-text font-mono-custom text-xs px-3 py-2 rounded-sm focus:border-neon-red focus:outline-none focus:ring-1 focus:ring-neon-red/30"
    >
      {options.map(o => (
        <option key={o} value={o}>{o}</option>
      ))}
    </select>
  );

  return (
    <div className="px-4 py-8 max-w-2xl mx-auto w-full">
      <div className="text-center mb-6">
        <span className="font-mono-custom text-xs text-neon-red tracking-widest uppercase">Step 3 of 3</span>
        <h2 className="font-display text-2xl sm:text-3xl font-black text-neon-text mt-2 mb-2">
          Configure Hardware
        </h2>
        <p className="font-mono-custom text-xs text-neon-muted">
          Select your components for accurate power estimation
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6" role="tablist">
        {['quick', 'manual'].map(t => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`flex-1 font-mono-custom text-xs py-2 px-4 uppercase tracking-widest border transition-all duration-200 rounded-sm ${tab === t ? 'border-neon-red text-neon-red bg-neon-red/10' : 'border-neon-border text-neon-muted hover:border-neon-red/40'}`}
          >
            {t === 'quick' ? '⚡ Quick Profile' : '🔧 Manual Config'}
          </button>
        ))}
      </div>

      {tab === 'quick' && (
        <div className="space-y-3" role="tabpanel">
          <p className="font-mono-custom text-xs text-neon-muted mb-4">
            Select a preset profile matching your device category:
          </p>
          {profileOptions.map(([key, profile]) => (
            <button
              key={key}
              onClick={() => applyProfile(key)}
              className="w-full card-cyber rounded-sm p-4 text-left group hover:border-neon-red/60 transition-all duration-200"
            >
              <div className="flex justify-between items-center">
                <span className="font-display text-sm font-bold text-neon-text group-hover:text-neon-red transition-colors">
                  {profile.label}
                </span>
                <span className="font-mono-custom text-xs text-neon-red">Select →</span>
              </div>
              <p className="font-mono-custom text-xs text-neon-muted mt-1">
                {profile.cpu} · {profile.gpu?.slice(0, 30)}...
              </p>
            </button>
          ))}
          <div className="pt-2">
            <button
              onClick={() => setTab('manual')}
              className="font-mono-custom text-xs text-neon-muted hover:text-neon-red transition-colors"
            >
              {'>'} Switch to Manual Config for precise control
            </button>
          </div>
        </div>
      )}

      {tab === 'manual' && (
        <div className="space-y-4" role="tabpanel">
          {/* CPU */}
          <Field label="CPU" id="cpu">
            <Select id="cpu" value={config.cpu} onChange={v => onConfigChange({ cpu: v })} options={cpuOptions} />
          </Field>

          {/* GPU */}
          <Field label="GPU / Graphics" id="gpu">
            <Select id="gpu" value={config.gpu} onChange={v => onConfigChange({ gpu: v })} options={gpuOptions} />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            {/* RAM Type */}
            <Field label="RAM Type" id="ramType">
              <Select id="ramType" value={config.ramType} onChange={v => onConfigChange({ ramType: v })} options={ramTypes} />
            </Field>

            {/* RAM Sticks */}
            <Field label="RAM Sticks" id="ramSticks">
              <select
                id="ramSticks"
                value={config.ramSticks}
                onChange={e => onConfigChange({ ramSticks: sanitizeNumber(e.target.value, 2, 1, 8) })}
                className="w-full bg-neon-darker border border-neon-border text-neon-text font-mono-custom text-xs px-3 py-2 rounded-sm focus:border-neon-red focus:outline-none"
              >
                {[1,2,4,8].map(n => <option key={n} value={n}>{n} stick{n > 1 ? 's' : ''}</option>)}
              </select>
            </Field>
          </div>

          {/* Storage */}
          <Field label="Storage Type" id="storage">
            <Select id="storage" value={config.storage} onChange={v => onConfigChange({ storage: v })} options={storageTypes} />
          </Field>

          {/* Monitor */}
          {deviceType === 'desktop' && (
            <Field label="Monitor" id="monitor">
              <Select id="monitor" value={config.monitor} onChange={v => onConfigChange({ monitor: v })} options={monitorTypes} />
            </Field>
          )}

          {/* PSU */}
          {deviceType === 'desktop' && (
            <Field label="PSU Efficiency Rating" id="psu">
              <Select id="psu" value={config.psu} onChange={v => onConfigChange({ psu: v })} options={psuTypes} />
            </Field>
          )}
        </div>
      )}

      {/* Usage settings — always visible */}
      <div className="mt-6 border-t border-neon-border pt-6">
        <p className="font-mono-custom text-xs text-neon-muted uppercase tracking-widest mb-4">Usage & Billing</p>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="hours" className="block font-mono-custom text-xs text-neon-muted uppercase tracking-widest mb-1">
              Hours / Day
            </label>
            <input
              id="hours"
              type="number"
              min="1"
              max="24"
              value={config.hoursPerDay}
              onChange={e => onConfigChange({ hoursPerDay: sanitizeNumber(e.target.value, 8, 1, 24) })}
              className="w-full bg-neon-darker border border-neon-border text-neon-text font-mono-custom text-xs px-3 py-2 rounded-sm focus:border-neon-red focus:outline-none"
              aria-label="Daily usage hours"
            />
          </div>
          <div>
            <label htmlFor="rate" className="block font-mono-custom text-xs text-neon-muted uppercase tracking-widest mb-1">
              ₱ / kWh Rate
            </label>
            <input
              id="rate"
              type="number"
              min="1"
              max="100"
              step="0.0001"
              value={config.electricityRate}
              onChange={e => onConfigChange({ electricityRate: sanitizeNumber(e.target.value, 14.3496, 1, 100) })}
              className="w-full bg-neon-darker border border-neon-border text-neon-text font-mono-custom text-xs px-3 py-2 rounded-sm focus:border-neon-red focus:outline-none"
              aria-label="Meralco electricity rate per kWh"
            />
          </div>
        </div>
        <p className="font-mono-custom text-xs text-neon-muted/60 mt-2">
          Default: ₱14.3496/kWh (Meralco standard residential rate)
        </p>
      </div>

      {/* Analyze button */}
      <div className="mt-8">
        <NeonButton
          variant="solid"
          size="lg"
          onClick={() => onAnalyze()}
          disabled={isAnalyzing}
          className="w-full"
          aria-label="Run power analysis"
        >
          {isAnalyzing ? '⚡ ANALYZING...' : '⚡ RUN POWER ANALYSIS'}
        </NeonButton>
      </div>
    </div>
  );
}
