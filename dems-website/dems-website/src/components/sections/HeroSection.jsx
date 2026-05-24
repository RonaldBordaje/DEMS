import { useEffect, useRef } from 'react';
import { GlitchText } from '../ui/GlitchText.jsx';
import { NeonButton } from '../ui/NeonButton.jsx';

export function HeroSection({ onDemoClick }) {
  const canvasRef = useRef(null);

  // Animated particle grid (low-end safe — uses Canvas 2D, not WebGL)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    let animId;
    let particles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Create sparse particle grid
    const cols = Math.floor(canvas.width / 60);
    const rows = Math.floor(canvas.height / 60);
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        particles.push({
          x: c * 60 + 30,
          y: r * 60 + 30,
          opacity: Math.random() * 0.4 + 0.05,
          speed: Math.random() * 0.005 + 0.002,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 0.01;

      particles.forEach(p => {
        const alpha = p.opacity * (0.5 + 0.5 * Math.sin(t * p.speed * 50 + p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 0, 51, ${alpha})`;
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 pt-20"
      aria-label="Hero section"
    >
      {/* Animated canvas background */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-60"
        style={{ pointerEvents: 'none' }}
      />

      {/* Grid overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 grid-bg opacity-30"
      />

      {/* Radial gradient center glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at center, #1A000580 0%, #05000090 60%, #050000 100%)' }}
      />

      {/* Corner decorations */}
      {['top-6 left-6', 'top-6 right-6', 'bottom-6 left-6', 'bottom-6 right-6'].map((pos, i) => (
        <div key={i} aria-hidden="true" className={`absolute ${pos} w-8 h-8 animate-corner-pulse`}>
          <div className={`absolute w-4 h-px bg-neon-red ${i < 2 ? 'top-0' : 'bottom-0'} ${i % 2 === 0 ? 'left-0' : 'right-0'}`} />
          <div className={`absolute h-4 w-px bg-neon-red ${i < 2 ? 'top-0' : 'bottom-0'} ${i % 2 === 0 ? 'left-0' : 'right-0'}`} />
        </div>
      ))}

      {/* Hero content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-neon-border bg-neon-card mb-8">
          <span className="w-2 h-2 rounded-full bg-neon-red animate-pulse" />
          <span className="font-mono-custom text-xs text-neon-muted tracking-widest uppercase">
            System Online · Demo Mode Active
          </span>
        </div>

        {/* Main title */}
        <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-8xl tracking-tight mb-4 leading-none">
          <GlitchText
            text="DEMS"
            className="block text-neon-red"
            style={{ textShadow: '0 0 30px #FF003360, 0 0 60px #FF003320' }}
            intensity="high"
          />
        </h1>

        <p className="font-display text-base sm:text-lg lg:text-2xl tracking-widest text-neon-text/70 mb-2 uppercase">
          Device Electric Monitoring System
        </p>

        <div className="w-48 h-px mx-auto my-6" style={{ background: 'linear-gradient(90deg, transparent, #FF0033, transparent)' }} />

        {/* Subtitle */}
        <p className="font-body text-base sm:text-lg text-neon-text/60 max-w-2xl mx-auto mb-10 leading-relaxed">
          Detect your hardware. Estimate real power consumption. Compute your exact{' '}
          <span className="text-neon-red font-semibold">Meralco electricity bill</span>.
          Built for Filipino households and businesses.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <NeonButton
            variant="solid"
            size="lg"
            onClick={onDemoClick}
            aria-label="Launch the DEMS live demo"
          >
            ⚡ Launch Live Demo
          </NeonButton>
          <NeonButton
            variant="outline"
            size="lg"
            onClick={() => document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' })}
            aria-label="Download DEMS desktop application"
          >
            Download Desktop App
          </NeonButton>
        </div>

        {/* Stats strip */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
          {[
            { value: '2010+', label: 'Hardware Support' },
            { value: '500+', label: 'CPU/GPU Profiles' },
            { value: '₱14.35', label: 'kWh Rate (Meralco)' },
            { value: '100%', label: 'Browser-Based' },
          ].map(stat => (
            <div key={stat.label} className="card-cyber rounded-sm px-4 py-3 text-center">
              <div className="font-display text-lg font-black text-neon-red text-glow-red">{stat.value}</div>
              <div className="font-mono-custom text-xs text-neon-muted mt-1 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce" aria-hidden="true">
        <span className="font-mono-custom text-xs text-neon-muted tracking-widest">SCROLL</span>
        <div className="w-px h-8 bg-gradient-to-b from-neon-red to-transparent" />
      </div>
    </section>
  );
}
