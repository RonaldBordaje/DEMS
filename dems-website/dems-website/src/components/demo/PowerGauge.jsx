import { useEffect, useRef } from 'react';
import { getWattColor, formatWatts } from '../../utils/formatters.js';

export function PowerGauge({ watts, label, maxWatts = 600, size = 160 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const s = size * dpr;
    canvas.width = s;
    canvas.height = s;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const r = size / 2 - 12;
    const startAngle = Math.PI * 0.75;
    const endAngle = Math.PI * 2.25;
    const totalAngle = endAngle - startAngle;

    const safeWatts = Math.min(Math.max(watts || 0, 0), maxWatts);
    const pct = safeWatts / maxWatts;
    const fillAngle = startAngle + totalAngle * pct;
    const color = getWattColor(safeWatts);

    ctx.clearRect(0, 0, size, size);

    // Background arc
    ctx.beginPath();
    ctx.arc(cx, cy, r, startAngle, endAngle);
    ctx.strokeStyle = '#1A0005';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Tick marks
    for (let i = 0; i <= 10; i++) {
      const angle = startAngle + (totalAngle * i) / 10;
      const inner = r - 14;
      const outer = r - 6;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
      ctx.lineTo(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer);
      ctx.strokeStyle = '#FF003330';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Fill arc
    if (pct > 0) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, startAngle, fillAngle);
      ctx.strokeStyle = color;
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.shadowColor = color;
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    // Center text — watts value
    ctx.fillStyle = color;
    ctx.font = `bold ${size * 0.16}px Orbitron, monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(Math.round(safeWatts), cx, cy - 6);

    // Unit
    ctx.fillStyle = '#882233';
    ctx.font = `${size * 0.09}px "Share Tech Mono", monospace`;
    ctx.fillText('WATTS', cx, cy + size * 0.12);
  }, [watts, maxWatts, size]);

  return (
    <div className="flex flex-col items-center gap-2">
      <canvas
        ref={canvasRef}
        aria-label={`${label}: ${formatWatts(watts)}`}
        role="img"
        style={{ width: size, height: size }}
      />
      <span className="font-mono-custom text-xs text-neon-muted uppercase tracking-widest">{label}</span>
    </div>
  );
}
