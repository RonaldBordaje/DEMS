export function FeaturesSection() {
  const features = [
    {
      icon: '🔍',
      title: 'Hardware Detection',
      description: 'Intelligently detects or estimates CPU, GPU, RAM, storage, and display type using browser APIs and user input.',
      tag: 'CORE',
    },
    {
      icon: '⚡',
      title: 'Power Analysis',
      description: 'Calculates idle, average, and peak wattage using a researched database of 500+ CPU/GPU profiles from 2010–2025.',
      tag: 'ENGINE',
    },
    {
      icon: '💰',
      title: 'Meralco Bill Estimator',
      description: 'Computes daily, monthly, and yearly electricity costs using the official Meralco ₱14.3496/kWh billing formula.',
      tag: 'BILLING',
    },
    {
      icon: '📊',
      title: 'Analytics Dashboard',
      description: 'Visual charts showing hourly usage profiles, monthly cost projections, and component-level power breakdown.',
      tag: 'ANALYTICS',
    },
    {
      icon: '⚖️',
      title: 'Efficiency Comparison',
      description: 'Compare laptop vs desktop, or any two hardware configurations side by side with performance-per-watt scoring.',
      tag: 'COMPARE',
    },
    {
      icon: '💡',
      title: 'Smart Recommendations',
      description: 'Get personalized energy-saving tips based on your detected hardware, usage pattern, and Meralco billing tier.',
      tag: 'AI TIPS',
    },
    {
      icon: '🌍',
      title: 'Carbon Footprint',
      description: 'Estimates annual CO₂ emissions based on Philippine grid carbon intensity (0.71 kg CO₂/kWh).',
      tag: 'ECO',
    },
    {
      icon: '📱',
      title: 'Works Everywhere',
      description: 'Optimized for low-end hardware from 2010 onwards. Runs smoothly on weak CPUs, limited RAM, and slow connections.',
      tag: 'COMPAT',
    },
  ];

  return (
    <section id="features" className="py-20 px-4 relative" aria-labelledby="features-heading">
      {/* Section background */}
      <div aria-hidden="true" className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="font-mono-custom text-xs text-neon-red tracking-widest uppercase">System Modules</span>
          <h2 id="features-heading" className="font-display text-3xl sm:text-4xl font-black text-neon-text mt-2 mb-4">
            Everything You Need to Monitor
            <span className="block text-neon-red text-glow-red">Power Consumption</span>
          </h2>
          <p className="text-neon-muted font-body max-w-xl mx-auto text-sm">
            DEMS combines hardware analysis, billing computation, and energy intelligence in one cyberpunk interface.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feat, i) => (
            <article
              key={feat.title}
              className="card-cyber rounded-sm p-5 group hover:border-neon-red/60 transition-all duration-300"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-2xl" role="img" aria-label={feat.title}>{feat.icon}</span>
                <span className="font-mono-custom text-xs text-neon-red/60 tracking-widest border border-neon-red/20 px-1.5 py-0.5 rounded-sm">
                  {feat.tag}
                </span>
              </div>
              <h3 className="font-display text-sm font-bold text-neon-text mb-2 group-hover:text-neon-red transition-colors">
                {feat.title}
              </h3>
              <p className="font-body text-xs text-neon-muted leading-relaxed">
                {feat.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
