export function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Choose Device Type',
      description: 'Select whether you\'re scanning a laptop or desktop. This unlocks the correct power profiles and browser detection APIs.',
      detail: 'Affects PSU overhead, display wattage, and battery analysis logic.',
    },
    {
      num: '02',
      title: 'Hardware Scan',
      description: 'DEMS reads navigator.hardwareConcurrency, deviceMemory, WebGL renderer hints, and platform data to estimate your specs.',
      detail: 'Missing data is filled by our hardware database of 500+ real-world components.',
    },
    {
      num: '03',
      title: 'Configure Specs',
      description: 'Review detected hardware and fill in any gaps. Select your CPU, GPU, RAM type, storage, monitor, and PSU efficiency.',
      detail: 'Our dropdown lists cover every major component released from 2010–2025.',
    },
    {
      num: '04',
      title: 'Power Analysis',
      description: 'Our engine computes idle, average, and peak wattage using real TDP data, usage profiles, and PSU efficiency curves.',
      detail: 'Validated by Vercel serverless API for server-side accuracy.',
    },
    {
      num: '05',
      title: 'Meralco Billing',
      description: 'Enter your daily usage hours and current Meralco rate. DEMS computes your exact daily, monthly, and yearly bill.',
      detail: 'Default rate: ₱14.3496/kWh. Adjustable to your actual Meralco statement.',
    },
    {
      num: '06',
      title: 'Review Dashboard',
      description: 'Explore your full analytics dashboard with usage charts, component breakdown, efficiency score, and energy-saving tips.',
      detail: 'Export or share your report. Compare against another device configuration.',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 px-4 bg-neon-card/40 relative" aria-labelledby="hiw-heading">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <span className="font-mono-custom text-xs text-neon-red tracking-widest uppercase">Process</span>
          <h2 id="hiw-heading" className="font-display text-3xl sm:text-4xl font-black text-neon-text mt-2">
            How It <span className="text-neon-red text-glow-red">Works</span>
          </h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div
            aria-hidden="true"
            className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px"
            style={{ background: 'linear-gradient(to bottom, transparent, #FF003350, #FF003380, #FF003350, transparent)' }}
          />

          <div className="space-y-8">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className={`relative flex flex-col sm:flex-row gap-6 items-start ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}
              >
                {/* Step number bubble */}
                <div className="relative z-10 flex-shrink-0 sm:w-1/2 flex sm:justify-center">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-display font-black text-sm text-neon-red border border-neon-red"
                    style={{ background: '#0A0000', boxShadow: '0 0 12px #FF003350' }}
                  >
                    {step.num}
                  </div>
                </div>

                {/* Content */}
                <div className={`flex-1 sm:w-1/2 card-cyber rounded-sm p-5 ${i % 2 === 0 ? 'sm:text-left' : 'sm:text-right'}`}>
                  <h3 className="font-display text-sm font-bold text-neon-red mb-2">{step.title}</h3>
                  <p className="font-body text-sm text-neon-text/80 mb-2 leading-relaxed">{step.description}</p>
                  <p className="font-mono-custom text-xs text-neon-muted">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
