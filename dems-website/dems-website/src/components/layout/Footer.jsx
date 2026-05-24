export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neon-border bg-neon-darker py-8 px-4" role="contentinfo">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
          <div>
            <span className="font-display text-neon-red text-sm tracking-widest block mb-2">DEMS</span>
            <p className="text-xs text-neon-muted font-mono-custom leading-relaxed">
              Device Electric Monitoring System<br />
              Power intelligence for every machine.
            </p>
          </div>
          <div>
            <span className="font-display text-neon-red text-xs tracking-widest block mb-2">LINKS</span>
            <ul className="space-y-1 text-xs font-mono-custom text-neon-muted">
              <li><a href="#features" className="hover:text-neon-red transition-colors">Features</a></li>
              <li><a href="#demo" className="hover:text-neon-red transition-colors">Live Demo</a></li>
              <li><a href="#download" className="hover:text-neon-red transition-colors">Download</a></li>
            </ul>
          </div>
          <div>
            <span className="font-display text-neon-red text-xs tracking-widest block mb-2">SYSTEM</span>
            <ul className="space-y-1 text-xs font-mono-custom text-neon-muted">
              <li>Meralco Rate: ₱14.3496/kWh</li>
              <li>Supports hardware from 2010+</li>
              <li>Windows · macOS · Linux</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-neon-border pt-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs font-mono-custom text-neon-muted">
            © {year} DEMS — Device Electric Monitoring System
          </p>
          <p className="text-xs font-mono-custom text-neon-muted">
            Demo Website · Powered by Vercel
          </p>
        </div>
      </div>
    </footer>
  );
}
