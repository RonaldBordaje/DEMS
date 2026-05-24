import { useState, useEffect, useCallback } from 'react';
import { LoadingBar } from '../ui/LoadingBar.jsx';
import { detectDeviceCapabilities, getInitialHardwareHints } from '../../utils/deviceDetector.js';

const SCAN_STEPS = [
  { key: 'cpu', label: 'CPU Cores', icon: '🔲' },
  { key: 'memory', label: 'System Memory', icon: '🧠' },
  { key: 'gpu', label: 'GPU / Renderer', icon: '🎮' },
  { key: 'storage', label: 'Storage Type', icon: '💾' },
  { key: 'platform', label: 'Operating Platform', icon: '💻' },
  { key: 'connection', label: 'Network Speed', icon: '🌐' },
  { key: 'display', label: 'Display Info', icon: '🖥️' },
];

export function HardwareScan({ deviceType, onScanComplete }) {
  const [scanIndex, setScanIndex] = useState(0);
  const [results, setResults] = useState({});
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [caps, setCaps] = useState(null);

  const buildResults = useCallback((capabilities, hints) => {
    return {
      cpu: `${capabilities.cores} logical cores detected${hints.cpuTier ? ` · ${hints.cpuTier} tier` : ''}`,
      memory: capabilities.memory
        ? `${capabilities.memory} GB RAM detected`
        : 'Memory: restricted by browser (privacy policy)',
      gpu: capabilities.gpu
        ? capabilities.gpu.slice(0, 60)
        : 'GPU name: restricted (WebGL debug extension unavailable)',
      storage: deviceType === 'laptop' ? 'Estimated: SSD (typical for modern laptops)' : 'Unable to detect — user input required',
      platform: capabilities.platform !== 'unknown'
        ? `Platform: ${capabilities.platform.toUpperCase()}`
        : 'Platform: undetected',
      connection: capabilities.connection !== 'unknown'
        ? `Connection: ${capabilities.connection.toUpperCase()}`
        : 'Connection: undetected',
      display: `${window.screen.width}×${window.screen.height} · ${window.devicePixelRatio}x DPR`,
    };
  }, [deviceType]);

  useEffect(() => {
    const capabilities = detectDeviceCapabilities();
    const hints = getInitialHardwareHints(capabilities);
    setCaps({ capabilities, hints });
    const builtResults = buildResults(capabilities, hints);

    let idx = 0;
    const advance = () => {
      if (idx >= SCAN_STEPS.length) {
        setDone(true);
        setProgress(100);
        setTimeout(() => onScanComplete({ capabilities, hints, scanResults: builtResults }), 1000);
        return;
      }
      const step = SCAN_STEPS[idx];
      setResults(prev => ({ ...prev, [step.key]: builtResults[step.key] }));
      setScanIndex(idx);
      setProgress(Math.round(((idx + 1) / SCAN_STEPS.length) * 100));
      idx++;
      setTimeout(advance, 500 + Math.random() * 300);
    };

    setTimeout(advance, 400);
  }, [deviceType, onScanComplete, buildResults]);

  return (
    <div className="flex flex-col items-center px-4 py-8 max-w-2xl mx-auto w-full">
      <div className="text-center mb-8">
        <span className="font-mono-custom text-xs text-neon-red tracking-widest uppercase">Step 2 of 3</span>
        <h2 className="font-display text-2xl sm:text-3xl font-black text-neon-text mt-2 mb-2">
          Scanning {deviceType === 'laptop' ? 'Laptop' : 'Desktop'}...
        </h2>
        <p className="font-mono-custom text-xs text-neon-muted">
          Reading browser-accessible hardware signals
        </p>
      </div>

      {/* Scan progress */}
      <div className="w-full mb-6">
        <LoadingBar progress={progress} label="HARDWARE SCAN" />
      </div>

      {/* Scan result list */}
      <div className="w-full space-y-2" role="log" aria-live="polite">
        {SCAN_STEPS.map((step, i) => {
          const isActive = i === scanIndex && !done;
          const isDone = results[step.key] !== undefined;

          return (
            <div
              key={step.key}
              className={`card-cyber rounded-sm px-4 py-3 flex items-start gap-3 transition-all duration-300 ${isActive ? 'border-neon-red/60' : isDone ? 'border-neon-border' : 'opacity-30'}`}
            >
              <span className="text-base flex-shrink-0" role="img" aria-hidden="true">{step.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono-custom text-xs text-neon-muted uppercase tracking-wider">{step.label}</span>
                  {isActive && (
                    <span className="font-mono-custom text-xs text-neon-red animate-pulse">SCANNING...</span>
                  )}
                  {isDone && !isActive && (
                    <span className="font-mono-custom text-xs text-green-500">✓ DONE</span>
                  )}
                </div>
                {isDone && (
                  <p className="font-mono-custom text-xs text-neon-text/80 mt-0.5 truncate">
                    {results[step.key]}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {done && (
        <div className="mt-6 text-center">
          <p className="font-mono-custom text-xs text-neon-red animate-pulse">
            ✓ SCAN COMPLETE — Loading hardware configuration...
          </p>
        </div>
      )}
    </div>
  );
}
