import { useState, useCallback } from 'react';
import { IntroSequence } from './IntroSequence.jsx';
import { DeviceSelector } from './DeviceSelector.jsx';
import { HardwareScan } from './HardwareScan.jsx';
import { HardwareForm } from './HardwareForm.jsx';
import { AnalyticsDashboard } from './AnalyticsDashboard.jsx';
import { useHardwareAnalysis } from '../../hooks/useHardwareAnalysis.js';
import { LoadingBar } from '../ui/LoadingBar.jsx';

// Demo flow steps
const STEPS = {
  INTRO: 'intro',
  SELECT: 'select',
  SCAN: 'scan',
  FORM: 'form',
  RESULTS: 'results',
};

export function DemoApp({ onClose }) {
  const [step, setStep] = useState(STEPS.INTRO);
  const [deviceType, setDeviceType] = useState(null);
  const [scanData, setScanData] = useState(null);

  const {
    config,
    result,
    isAnalyzing,
    error,
    runAnalysis,
    updateConfig,
    resetAnalysis,
    setConfig,
  } = useHardwareAnalysis();

  const handleIntroComplete = useCallback(() => setStep(STEPS.SELECT), []);

  const handleDeviceSelect = useCallback((type) => {
    setDeviceType(type);
    updateConfig({ deviceType: type });
    setStep(STEPS.SCAN);
  }, [updateConfig]);

  const handleScanComplete = useCallback((data) => {
    setScanData(data);
    // Pre-fill config based on scan hints
    const { hints } = data;
    if (hints.cpuTier === 'high') {
      updateConfig({ cpu: 'Intel Core i7-12700H', ramType: 'DDR5', storage: 'NVMe SSD' });
    } else if (hints.cpuTier === 'mid') {
      updateConfig({ cpu: 'Intel Core i5-8250U', ramType: 'DDR4', storage: 'SATA SSD' });
    } else {
      updateConfig({ cpu: 'Intel Core i5-4200U', ramType: 'DDR3', storage: 'HDD' });
    }
    setStep(STEPS.FORM);
  }, [updateConfig]);

  const handleAnalyze = useCallback(async () => {
    await runAnalysis();
    setStep(STEPS.RESULTS);
  }, [runAnalysis]);

  const handleReset = useCallback(() => {
    resetAnalysis();
    setDeviceType(null);
    setScanData(null);
    setStep(STEPS.SELECT);
  }, [resetAnalysis]);

  // Step indicator labels
  const stepLabels = [
    { key: STEPS.SELECT, label: 'Device Type' },
    { key: STEPS.SCAN, label: 'Hardware Scan' },
    { key: STEPS.FORM, label: 'Configure' },
    { key: STEPS.RESULTS, label: 'Results' },
  ];
  const currentStepIdx = stepLabels.findIndex(s => s.key === step);

  return (
    <div
      className="fixed inset-0 z-30 bg-neon-darker/98 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="DEMS Live Demo"
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="fixed top-4 right-4 z-50 w-10 h-10 flex items-center justify-center border border-neon-border text-neon-muted hover:text-neon-red hover:border-neon-red transition-all rounded-sm"
        aria-label="Close demo"
      >
        ✕
      </button>

      {/* Intro overlay — rendered separately */}
      {step === STEPS.INTRO && <IntroSequence onComplete={handleIntroComplete} />}

      {/* Main demo shell */}
      {step !== STEPS.INTRO && (
        <div className="min-h-screen flex flex-col">
          {/* Demo header */}
          <div className="sticky top-0 z-20 bg-neon-darker/95 border-b border-neon-border px-4 py-3">
            <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="font-display text-xs font-black text-neon-red tracking-widest">DEMS</span>
                <span className="font-mono-custom text-xs text-neon-muted">LIVE DEMO</span>
                {deviceType && (
                  <span className="font-mono-custom text-xs text-neon-muted border border-neon-border px-2 py-0.5 rounded-sm">
                    {deviceType === 'laptop' ? '💻' : '🖥️'} {deviceType}
                  </span>
                )}
              </div>

              {/* Step progress */}
              {step !== STEPS.RESULTS && (
                <div className="flex items-center gap-2">
                  {stepLabels.map((s, i) => (
                    <div key={s.key} className="flex items-center gap-1">
                      <div
                        className={`w-2 h-2 rounded-full transition-all ${i <= currentStepIdx ? 'bg-neon-red' : 'bg-neon-border'}`}
                        style={i === currentStepIdx ? { boxShadow: '0 0 6px #FF0033' } : {}}
                      />
                      <span className={`font-mono-custom text-xs hidden sm:block ${i === currentStepIdx ? 'text-neon-red' : 'text-neon-muted/40'}`}>
                        {s.label}
                      </span>
                      {i < stepLabels.length - 1 && (
                        <span className="font-mono-custom text-xs text-neon-border mx-0.5">·</span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Content area */}
          <div className="flex-1">
            {step === STEPS.SELECT && (
              <DeviceSelector onSelect={handleDeviceSelect} />
            )}

            {step === STEPS.SCAN && (
              <HardwareScan
                deviceType={deviceType}
                onScanComplete={handleScanComplete}
              />
            )}

            {step === STEPS.FORM && (
              <HardwareForm
                deviceType={deviceType}
                scanData={scanData}
                config={config}
                onConfigChange={updateConfig}
                onAnalyze={handleAnalyze}
                isAnalyzing={isAnalyzing}
              />
            )}

            {/* Analyzing overlay */}
            {isAnalyzing && (
              <div className="fixed inset-0 z-40 bg-neon-darker/90 flex flex-col items-center justify-center gap-6 px-4">
                <div className="text-6xl animate-spin_slow">⚡</div>
                <div className="text-center">
                  <p className="font-display text-lg font-black text-neon-red mb-1">ANALYZING...</p>
                  <p className="font-mono-custom text-xs text-neon-muted">
                    Running power estimation · Computing Meralco costs
                  </p>
                </div>
                <div className="w-64">
                  <LoadingBar progress={75} animated label="PROCESSING" />
                </div>
              </div>
            )}

            {/* Error state */}
            {error && !isAnalyzing && (
              <div className="max-w-lg mx-auto px-4 py-12 text-center">
                <p className="font-display text-lg font-black text-red-400 mb-3">Analysis Error</p>
                <p className="font-mono-custom text-xs text-neon-muted mb-6">{error}</p>
                <button
                  onClick={() => setStep(STEPS.FORM)}
                  className="btn-neon px-6 py-2 text-xs font-display tracking-widest"
                >
                  <span>← Go Back</span>
                </button>
              </div>
            )}

            {step === STEPS.RESULTS && result && (
              <AnalyticsDashboard result={result} onReset={handleReset} />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
