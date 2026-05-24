import { NeonButton } from '../ui/NeonButton.jsx';

export function DeviceSelector({ onSelect }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 py-12">
      <div className="text-center mb-10">
        <span className="font-mono-custom text-xs text-neon-red tracking-widest uppercase">Step 1 of 3</span>
        <h2 className="font-display text-2xl sm:text-3xl font-black text-neon-text mt-2 mb-3">
          What are you scanning?
        </h2>
        <p className="font-body text-sm text-neon-muted max-w-sm mx-auto">
          Device type determines the power profile, PSU overhead, display wattage, and battery analysis logic.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-xl">
        {/* Laptop */}
        <button
          onClick={() => onSelect('laptop')}
          className="card-cyber rounded-sm p-8 text-center group hover:border-neon-red/80 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-neon-red/50"
          aria-label="Select laptop"
        >
          <div
            className="text-6xl mb-4 group-hover:animate-float inline-block"
            role="img"
            aria-hidden="true"
          >
            💻
          </div>
          <h3 className="font-display text-lg font-black text-neon-text group-hover:text-neon-red transition-colors mb-2">
            Laptop
          </h3>
          <p className="font-mono-custom text-xs text-neon-muted leading-relaxed">
            Ultrabook · Gaming Laptop · Business Notebook
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-1">
            {['Low-end', 'Mid-range', 'High-end', '2010+'].map(tag => (
              <span key={tag} className="font-mono-custom text-xs px-2 py-0.5 border border-neon-border text-neon-muted/60 rounded-sm">
                {tag}
              </span>
            ))}
          </div>
        </button>

        {/* Desktop */}
        <button
          onClick={() => onSelect('desktop')}
          className="card-cyber rounded-sm p-8 text-center group hover:border-neon-red/80 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-neon-red/50"
          aria-label="Select desktop"
        >
          <div
            className="text-6xl mb-4 group-hover:animate-float inline-block"
            role="img"
            aria-hidden="true"
          >
            🖥️
          </div>
          <h3 className="font-display text-lg font-black text-neon-text group-hover:text-neon-red transition-colors mb-2">
            Desktop
          </h3>
          <p className="font-mono-custom text-xs text-neon-muted leading-relaxed">
            Budget Build · Mid-Range · Workstation · Gaming PC
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-1">
            {['Low-end', 'Mid-range', 'High-end', '2010+'].map(tag => (
              <span key={tag} className="font-mono-custom text-xs px-2 py-0.5 border border-neon-border text-neon-muted/60 rounded-sm">
                {tag}
              </span>
            ))}
          </div>
        </button>
      </div>

      {/* Info note */}
      <div className="mt-8 max-w-sm text-center">
        <p className="font-mono-custom text-xs text-neon-muted/60 leading-relaxed">
          {'>'} Browser hardware access is limited by security policies.<br />
          {'>'} DEMS uses intelligent estimation + your input for accuracy.
        </p>
      </div>
    </div>
  );
}
