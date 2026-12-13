'use client';

import { useEffect, useRef, useState } from 'react';

const stages = [
  { title: 'Sensor', body: 'A sensor measures vibration at the motor bearing.' },
  { title: 'PLC', body: 'The controller records the reading alongside motor speed and load.' },
  { title: 'Edge gateway', body: 'The gateway reads the PLC over OPC UA and sends a time-stamped sample via MQTT.' },
  { title: 'Trend analysis', body: 'Software flags a rise in vibration compared with past runs at the same load.' },
  { title: 'Maintenance', body: 'The team gets an alert to inspect the bearing during the next planned stop.' },
];

export function SignalChain() {
  const figure = useRef<HTMLElement>(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRun(1);
        observer.disconnect();
      }
    }, { threshold: 0.35 });
    observer.observe(figure.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={figure} className="signal-chain">
      <figcaption className="flex items-center justify-between gap-3 mb-5">
        <span className="font-mono text-xs tracking-wider uppercase text-accent-light">Example · Motor vibration</span>
        <button type="button" className="flex gap-2 items-center py-3 text-sm hover:text-accent-light motion-reduce:hidden"
          onClick={() => setRun(n => n + 1)} aria-label="Replay signal flow">
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M3 2v6h6M3 8a7 7 0 1 1 0 5" />
          </svg>
          Replay
        </button>
      </figcaption>
      <ol key={run} className={`grid lg:grid-cols-5 ${run ? 'transmitting' : ''}`}>
        {stages.map((s, i) => (
          <li key={s.title} className="relative pl-16 pb-7 lg:pl-0 lg:pr-6 lg:pb-0" style={{ animationDelay: `${i * 850}ms` }}>
            <span className="signal-node">0{i+1}</span>
            <h3 className="lg:mt-5 text-lg">{s.title}</h3>
            <p className="mt-2 text-ink-invert/75">{s.body}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
