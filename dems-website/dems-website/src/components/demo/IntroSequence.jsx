import { useState, useEffect } from 'react';
import { TerminalText } from '../ui/TerminalText.jsx';
import { LoadingBar } from '../ui/LoadingBar.jsx';
import { GlitchText } from '../ui/GlitchText.jsx';

const BOOT_LINES = [
  'DEMS v1.0.0 — Device Electric Monitoring System',
  'Initializing power analysis engine...',
  'Loading hardware TDP database [500+ profiles]...',
  'Connecting to Meralco billing module...',
  'Detecting browser capabilities...',
  'Calibrating power estimator...',
  'System ready. Welcome, engineer.',
];

export function IntroSequence({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [textDone, setTextDone] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  // Progress bar tied to text completion
  useEffect(() => {
    const step = 100 / (BOOT_LINES.length * 12);
    const id = setInterval(() => {
      setProgress(p => {
        const next = Math.min(p + step, 99);
        return next;
      });
    }, 80);
    return () => clearInterval(id);
  }, []);

  const handleTextDone = () => {
    setTextDone(true);
    setProgress(100);
    setTimeout(() => {
      setFadeOut(true);
      setTimeout(onComplete, 600);
    }, 800);
  };

  return (
    <div
      className={`fixed inset-0 z-50 bg-neon-darker flex flex-col items-center justify-center p-6 transition-opacity duration-600 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}
      role="status"
      aria-label="Loading DEMS system"
    >
      {/* Scanlines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.15) 3px, rgba(0,0,0,0.15) 4px)',
        }}
      />

      {/* Center content */}
      <div className="w-full max-w-xl">
        {/* Logo */}
        <div className="text-center mb-10">
          <GlitchText
            text="DEMS"
            tag="h1"
            intensity="high"
            className="font-display text-6xl sm:text-8xl font-black text-neon-red block"
            style={{ textShadow: '0 0 40px #FF003360, 0 0 80px #FF003320' }}
          />
          <p className="font-mono-custom text-xs text-neon-muted tracking-widest mt-2">
            DEVICE ELECTRIC MONITORING SYSTEM
          </p>
        </div>

        {/* Terminal output */}
        <div className="card-cyber rounded-sm p-5 mb-6 min-h-[180px]">
          <TerminalText
            lines={BOOT_LINES}
            speed={30}
            onComplete={handleTextDone}
          />
        </div>

        {/* Progress bar */}
        <LoadingBar progress={progress} label="SYSTEM BOOT" />

        {/* Skip hint */}
        {!textDone && (
          <div className="text-center mt-4">
            <button
              onClick={() => { setProgress(100); setFadeOut(true); setTimeout(onComplete, 600); }}
              className="font-mono-custom text-xs text-neon-muted/50 hover:text-neon-muted transition-colors"
              aria-label="Skip intro animation"
            >
              [PRESS ENTER TO SKIP]
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
