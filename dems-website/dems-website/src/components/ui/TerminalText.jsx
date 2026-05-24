import { useState, useEffect, useRef } from 'react';

export function TerminalText({ lines = [], speed = 40, onComplete, className = '' }) {
  const [displayed, setDisplayed] = useState([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [done, setDone] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    setDisplayed([]);
    setCurrentLine(0);
    setCurrentChar(0);
    setDone(false);
  }, [lines]);

  useEffect(() => {
    if (done || currentLine >= lines.length) {
      if (!done && currentLine >= lines.length) {
        setDone(true);
        onCompleteRef.current?.();
      }
      return;
    }

    const line = lines[currentLine];

    if (currentChar < line.length) {
      const t = setTimeout(() => {
        setDisplayed(prev => {
          const updated = [...prev];
          updated[currentLine] = (updated[currentLine] || '') + line[currentChar];
          return updated;
        });
        setCurrentChar(c => c + 1);
      }, speed);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setCurrentLine(l => l + 1);
        setCurrentChar(0);
      }, speed * 5);
      return () => clearTimeout(t);
    }
  }, [currentLine, currentChar, lines, speed, done]);

  return (
    <div className={`font-mono-custom text-sm leading-relaxed ${className}`} role="log" aria-live="polite">
      {displayed.map((line, i) => (
        <div key={i} className="text-neon-text opacity-90">
          <span className="text-neon-red mr-2">{'>'}</span>
          {line}
          {i === displayed.length - 1 && !done && (
            <span className="terminal-cursor ml-1" aria-hidden="true" />
          )}
        </div>
      ))}
    </div>
  );
}
