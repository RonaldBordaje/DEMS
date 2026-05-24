import { useEffect, useState } from 'react';

export function LoadingBar({ progress = 0, label = '', animated = true, className = '' }) {
  const [displayProgress, setDisplayProgress] = useState(0);

  useEffect(() => {
    const target = Math.min(Math.max(progress, 0), 100);
    if (!animated) { setDisplayProgress(target); return; }

    const step = () => {
      setDisplayProgress(prev => {
        if (prev >= target) return target;
        return Math.min(prev + 1, target);
      });
    };

    const id = setInterval(step, 16);
    return () => clearInterval(id);
  }, [progress, animated]);

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-mono-custom text-neon-muted uppercase tracking-widest">{label}</span>
          <span className="text-xs font-mono-custom text-neon-red">{Math.round(displayProgress)}%</span>
        </div>
      )}
      <div
        className="w-full h-1 rounded-full overflow-hidden"
        style={{ background: '#1A0005' }}
        role="progressbar"
        aria-valuenow={Math.round(displayProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <div
          className="h-full transition-all duration-100 ease-out"
          style={{
            width: `${displayProgress}%`,
            background: 'linear-gradient(90deg, #CC0022, #FF0033, #FF6680)',
            boxShadow: '0 0 8px #FF003380',
          }}
        />
      </div>
    </div>
  );
}
