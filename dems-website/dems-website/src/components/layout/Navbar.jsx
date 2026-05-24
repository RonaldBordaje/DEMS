import { useState, useEffect } from 'react';
import { GlitchText } from '../ui/GlitchText.jsx';

export function Navbar({ onDemoClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Live Demo', href: '#demo', onClick: onDemoClick },
    { label: 'Download', href: '#download' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-neon-darker/95 backdrop-blur-md border-b border-neon-border' : 'bg-transparent'}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group" aria-label="DEMS Home">
          <div className="w-8 h-8 relative flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-neon-red rotate-45 group-hover:rotate-12 transition-transform duration-300" style={{ boxShadow: '0 0 8px #FF0033' }} />
            <span className="absolute text-neon-red font-display text-xs font-black">⚡</span>
          </div>
          <span className="font-display text-lg font-black tracking-widest text-neon-red" style={{ textShadow: '0 0 10px #FF003370' }}>
            DEMS
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-6" role="list">
          {navLinks.map(link => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={link.onClick}
                className="font-mono-custom text-xs tracking-widest uppercase text-neon-muted hover:text-neon-red transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-neon-red group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA button */}
        <div className="hidden md:block">
          <button
            onClick={onDemoClick}
            className="btn-neon-solid px-5 py-2 text-xs font-display tracking-widest rounded-sm"
          >
            <span>Launch Demo</span>
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className={`block w-6 h-px bg-neon-red transition-transform duration-200 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-px bg-neon-red transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-px bg-neon-red transition-transform duration-200 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-neon-darker border-b border-neon-border px-4 py-4">
          <ul className="flex flex-col gap-4" role="list">
            {navLinks.map(link => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => { setMenuOpen(false); link.onClick?.(); }}
                  className="font-mono-custom text-xs tracking-widest uppercase text-neon-muted hover:text-neon-red transition-colors block py-1"
                >
                  {'> '}{link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
