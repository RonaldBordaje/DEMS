/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        neon: {
          red: '#FF0033',
          redDim: '#CC0022',
          redGlow: '#FF003380',
          pink: '#FF1744',
          dark: '#0A0000',
          darker: '#050000',
          card: '#110000',
          border: '#330011',
          text: '#FFB3B3',
          muted: '#882233',
        },
      },
      fontFamily: {
        mono: ['"Share Tech Mono"', 'Courier New', 'monospace'],
        display: ['"Orbitron"', 'monospace'],
        body: ['"Exo 2"', 'sans-serif'],
      },
      animation: {
        glitch: 'glitch 2s infinite',
        scanline: 'scanline 4s linear infinite',
        pulse_red: 'pulse_red 2s ease-in-out infinite',
        flicker: 'flicker 0.15s infinite',
        float: 'float 6s ease-in-out infinite',
        spin_slow: 'spin 8s linear infinite',
      },
      keyframes: {
        glitch: {
          '0%, 100%': { transform: 'translate(0)', filter: 'none' },
          '20%': { transform: 'translate(-2px, 2px)', filter: 'hue-rotate(90deg)' },
          '40%': { transform: 'translate(2px, -2px)', filter: 'hue-rotate(-90deg)' },
          '60%': { transform: 'translate(-1px, 1px)', filter: 'none' },
          '80%': { transform: 'translate(1px, -1px)', filter: 'hue-rotate(45deg)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        pulse_red: {
          '0%, 100%': { boxShadow: '0 0 5px #FF0033, 0 0 10px #FF0033' },
          '50%': { boxShadow: '0 0 20px #FF0033, 0 0 40px #FF0033, 0 0 60px #FF003350' },
        },
        flicker: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.85 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      boxShadow: {
        neon: '0 0 5px #FF0033, 0 0 20px #FF003350',
        neon_lg: '0 0 10px #FF0033, 0 0 40px #FF003360, 0 0 80px #FF003320',
        card: '0 0 1px #FF003340, inset 0 0 20px #FF000310',
      },
      backgroundImage: {
        'grid-red': 'linear-gradient(#FF003308 1px, transparent 1px), linear-gradient(90deg, #FF003308 1px, transparent 1px)',
        'radial-red': 'radial-gradient(ellipse at center, #1A0005 0%, #050000 70%)',
      },
      backgroundSize: {
        grid: '40px 40px',
      },
    },
  },
  plugins: [],
};
