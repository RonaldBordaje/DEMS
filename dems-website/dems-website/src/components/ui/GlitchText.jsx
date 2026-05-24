import { useRef, useEffect } from 'react';

export function GlitchText({ text, className = '', tag: Tag = 'span', intensity = 'normal' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const interval = intensity === 'high' ? 2000 : 4000;
    const duration = intensity === 'high' ? 300 : 150;

    const glitch = () => {
      el.style.animation = `glitch ${duration}ms steps(2) forwards`;
      setTimeout(() => { if (el) el.style.animation = ''; }, duration);
    };

    const id = setInterval(glitch, interval + Math.random() * 2000);
    return () => clearInterval(id);
  }, [intensity]);

  return (
    <Tag ref={ref} className={`relative inline-block ${className}`} data-text={text}>
      {text}
    </Tag>
  );
}
