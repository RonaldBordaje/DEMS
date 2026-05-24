import { useState, lazy, Suspense, useCallback } from 'react';
import { Navbar } from './components/layout/Navbar.jsx';
import { Footer } from './components/layout/Footer.jsx';
import { HeroSection } from './components/sections/HeroSection.jsx';
import { FeaturesSection } from './components/sections/FeaturesSection.jsx';
import { HowItWorks } from './components/sections/HowItWorks.jsx';
import { DownloadCTA } from './components/sections/DownloadCTA.jsx';

// Lazy load the heavy demo component — only loaded when user clicks "Launch Demo"
const DemoApp = lazy(() =>
  import('./components/demo/DemoApp.jsx').then(m => ({ default: m.DemoApp }))
);

function DemoFallback() {
  return (
    <div className="fixed inset-0 z-30 bg-neon-darker flex items-center justify-center">
      <div className="text-center">
        <div className="font-display text-4xl font-black text-neon-red mb-3">DEMS</div>
        <div className="font-mono-custom text-xs text-neon-muted animate-pulse">Loading demo engine...</div>
      </div>
    </div>
  );
}

export default function App() {
  const [demoOpen, setDemoOpen] = useState(false);

  const openDemo = useCallback((e) => {
    if (e?.preventDefault) e.preventDefault();
    setDemoOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeDemo = useCallback(() => {
    setDemoOpen(false);
    document.body.style.overflow = '';
  }, []);

  return (
    <div className="min-h-screen bg-neon-darker text-neon-text">
      <Navbar onDemoClick={openDemo} />

      <main>
        <HeroSection onDemoClick={openDemo} />

        <FeaturesSection />

        <HowItWorks />

        {/* Demo anchor — visible scroll target */}
        <section
          id="demo"
          className="py-16 px-4 text-center bg-neon-card/30 border-y border-neon-border"
          aria-label="Live demo launch"
        >
          <span className="font-mono-custom text-xs text-neon-red tracking-widest uppercase">Interactive Demo</span>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-neon-text mt-2 mb-4">
            Experience DEMS <span className="text-neon-red">Live</span>
          </h2>
          <p className="font-body text-neon-muted text-sm max-w-xl mx-auto mb-8">
            Scan your device, input your hardware specs, and get an instant Meralco electricity estimate — all in your browser.
          </p>
          <button
            onClick={openDemo}
            className="btn-neon-solid px-8 py-4 text-sm font-display tracking-widest rounded-sm"
            aria-label="Open the DEMS live demo"
          >
            ⚡ Launch DEMS Demo
          </button>
        </section>

        <DownloadCTA />
      </main>

      <Footer />

      {/* Demo modal — lazy loaded */}
      {demoOpen && (
        <Suspense fallback={<DemoFallback />}>
          <DemoApp onClose={closeDemo} />
        </Suspense>
      )}
    </div>
  );
}
