import { NeonButton } from '../ui/NeonButton.jsx';

export function DownloadCTA() {
  const platforms = [
    { icon: '🪟', label: 'Windows', sub: 'Windows 10/11 · x64', status: 'coming-soon' },
    { icon: '🍎', label: 'macOS', sub: 'macOS 12+ · Intel & Apple Silicon', status: 'coming-soon' },
    { icon: '🐧', label: 'Linux', sub: 'Ubuntu 20.04+ · AppImage', status: 'coming-soon' },
  ];

  return (
    <section id="download" className="py-20 px-4 relative overflow-hidden" aria-labelledby="download-heading">
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at center bottom, #1A000540 0%, transparent 70%)' }}
      />
      <div aria-hidden="true" className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-neon-red/30 bg-neon-card mb-8">
          <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
          <span className="font-mono-custom text-xs text-yellow-400/80 tracking-widest uppercase">
            Desktop App · Coming Soon
          </span>
        </div>

        <h2 id="download-heading" className="font-display text-3xl sm:text-5xl font-black mb-4 leading-tight">
          <span className="text-neon-text">Download</span>{' '}
          <span className="text-neon-red text-glow-red">DEMS Desktop</span>
        </h2>

        <p className="font-body text-neon-muted text-sm sm:text-base max-w-2xl mx-auto mb-4 leading-relaxed">
          The full desktop application accesses{' '}
          <span className="text-neon-text">real hardware telemetry</span> — actual CPU wattage via RAPL,
          GPU power via NVML/ADL, battery discharge rates, and live Meralco cost tracking.
          No browser limitations. No estimations. <span className="text-neon-red">Real data.</span>
        </p>

        <p className="font-mono-custom text-xs text-neon-muted/60 mb-10">
          The demo above shows the web-based estimation engine. The desktop app goes further.
        </p>

        {/* Platform cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {platforms.map(p => (
            <div key={p.label} className="card-cyber rounded-sm p-6 text-center group">
              <span className="text-4xl block mb-3" role="img" aria-label={p.label}>{p.icon}</span>
              <h3 className="font-display text-sm font-bold text-neon-text mb-1">{p.label}</h3>
              <p className="font-mono-custom text-xs text-neon-muted mb-3">{p.sub}</p>
              <span className="inline-block font-mono-custom text-xs text-yellow-400/70 border border-yellow-400/20 px-3 py-1 rounded-sm">
                Coming Soon
              </span>
            </div>
          ))}
        </div>

        {/* Desktop features vs web features */}
        <div className="card-cyber rounded-sm p-6 text-left mb-8">
          <h3 className="font-display text-xs text-neon-red tracking-widest uppercase mb-4">Desktop vs Web Demo</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-mono-custom">
            <div>
              <p className="text-neon-red mb-2 font-bold">✓ Web Demo (This Site)</p>
              <ul className="space-y-1 text-neon-muted">
                <li>• Browser-based hardware hints</li>
                <li>• TDP database estimation</li>
                <li>• Meralco billing calculator</li>
                <li>• Analytics dashboard</li>
                <li>• Energy recommendations</li>
              </ul>
            </div>
            <div>
              <p className="text-neon-red mb-2 font-bold">⚡ Desktop App (Coming)</p>
              <ul className="space-y-1 text-neon-muted">
                <li>• Real-time watt measurement (RAPL/NVML)</li>
                <li>• Live battery charge/discharge tracking</li>
                <li>• Per-process power attribution</li>
                <li>• Meralco bill history export</li>
                <li>• Hardware upgrade ROI calculator</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Notify CTA */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <NeonButton variant="solid" size="lg" onClick={() => alert('Thank you! We will notify you when DEMS Desktop launches.')}>
            🔔 Notify Me on Launch
          </NeonButton>
          <NeonButton variant="outline" size="lg" onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}>
            Try Web Demo Now
          </NeonButton>
        </div>
      </div>
    </section>
  );
}
