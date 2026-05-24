export function ScanLine({ active = true }) {
  if (!active) return null;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      style={{ mixBlendMode: 'overlay' }}
    >
      <div
        className="absolute left-0 right-0 h-px animate-scan-down"
        style={{
          background: 'linear-gradient(90deg, transparent, #FF003360, #FF0033, #FF003360, transparent)',
          boxShadow: '0 0 10px #FF003340',
        }}
      />
    </div>
  );
}
