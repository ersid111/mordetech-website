'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Button } from './ui';

const scenes = [
  {
    image: 'welding', label: 'Industrial automation & IoT',
    title: 'Smarter factories.', accent: 'Powered by AI.',
    description: 'We connect machines, PLCs and AI vision systems to help manufacturers cut downtime and catch defects early.',
    action: 'Explore solutions', href: '#solutions',
  },
  {
    image: 'controls', label: 'Industrial IoT & OEE',
    title: 'Every machine.', accent: 'One clear view.',
    description: 'Track when your line stops, how long it stays idle and where each shift can recover lost production time.',
    action: 'Explore industrial IoT', href: '/solutions/industrial-iot-oee',
  },
  {
    image: 'optics', label: 'AI vision inspection',
    title: 'Catch defects.', accent: 'At line speed.',
    description: 'AI checks every part for defects and sends a pass or reject signal directly to your controller.',
    action: 'Explore AI inspection', href: '/solutions/ai-vision-inspection',
  },
];

// Draw a burst in a small region around the torch. Positions and
// velocities are expressed in the original photograph's coordinate system.
function WeldingArc({ running }: { running: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx || !running) return;
    const sparks = Array.from({ length: 260 }, () => ({
      start: Math.random() * 4, duration: .2 + Math.random() * .35,
      vx: (Math.random() - .69) * 635, vy: -60 - Math.random() * 475,
    }));
    const halo = ctx.createRadialGradient(280, 240, 0, 280, 240, 90);
    halo.addColorStop(0, 'white');
    halo.addColorStop(.18, '#a0faff');
    halo.addColorStop(1, 'rgba(0,120,255,0)');
    const start = performance.now();
    let frame: number;
    function draw(now: number) {
      if (!ctx) return;
      const t = ((now - start) / 1000) % 5.2;
      ctx.clearRect(0, 0, 480, 360);
      frame = requestAnimationFrame(draw);
      if (t > 4.6) return;
      ctx.fillStyle = halo;
      ctx.globalAlpha = Math.min(1, (4.6 - t) * 2) * (.56 + .14 * Math.sin(t * 26));
      ctx.fillRect(190, 150, 180, 180);
      ctx.strokeStyle = '#fff3da';
      ctx.lineWidth = 1.8;
      for (const s of sparks) {
        const age = t - s.start;
        if (age < 0 || age > s.duration) continue;
        const x = 280 + s.vx * age;
        const y = 240 + s.vy * age + 320 * age * age;
        ctx.globalAlpha = 1 - (age / s.duration) ** 2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - s.vx * .023, y - (s.vy + 640 * age) * .023);
        ctx.stroke();
      }
    }
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [running]);
  return <canvas ref={canvas} width="480" height="360" className="welding-arc" />;
}

function Arrow() {
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 12h18m-7-7 7 7-7 7" />
  </svg>;
}

export function FactoryHero({ onDemo }: { onDemo: () => void }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(true);
  const hero = useRef<HTMLElement>(null);
  const running = visible && !paused && !reduced;
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReduced(media.matches);
    syncMotion();
    media.addEventListener('change', syncMotion);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(hero.current!);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', syncMotion);
    };
  }, []);
  const scene = scenes[index];
  const step = (delta: number) => setIndex(i => (i + delta + scenes.length) % scenes.length);

  return (
    <section ref={hero} className="plant-hero" data-running={running} aria-label="Industrial solutions" aria-roledescription="carousel">
      <div className="backdrop" aria-hidden="true">
        {scenes.map(({ image }, i) => (
          <div key={image} className={'scene ' + image} data-active={i === index}>
            <Image src={'/images/' + image + '.webp'} alt="" fill unoptimized preload={i === 0} />
            {image === 'welding' && index === 0 && <WeldingArc running={running} />}
          </div>
        ))}
      </div>
      <div className="shell hero-layout">
        <div className="hero-copy">
          <div aria-live="polite" aria-atomic="true">
            <div key={index} className="scene-copy">
              <p className="eyebrow">{scene.label}</p>
              <h1>{scene.title}<br /><span>{scene.accent}</span></h1>
              <p className="hero-description">{scene.description}</p>
            </div>
          </div>
          <div className="hero-actions">
            <Button href={scene.href}>{scene.action}<Arrow /></Button>
            <button type="button" className="demo-trigger" aria-haspopup="dialog" onClick={onDemo}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
                <path d="M10 7.8v8.4l6.6-4.2z" fill="currentColor" />
              </svg>
              Try AI vision
            </button>
          </div>
        </div>
        <div className="scene-bar">
          <div className="scene-controls">
            <button type="button" onClick={() => step(-1)} aria-label="Previous scene"><Arrow /></button>
            <button type="button" onClick={() => step(1)} aria-label="Next scene"><Arrow /></button>
            <span className="scene-number" aria-hidden="true">0{index + 1}</span>
            <div className="scene-meter" aria-hidden="true"><span style={{width: ((index + 1) / scenes.length) * 100 + '%'}} /></div>
            <span aria-hidden="true">0{scenes.length}</span>
            <button className="scene-play" type="button" onClick={() => setPaused(v => !v)}
              aria-label={paused ? 'Play scene animation' : 'Pause scene animation'}>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d={paused ? 'M4 2 14 8 4 14Z' : 'M3 2h3v12H3zm6 0h3v12H9z'} />
              </svg>
            </button>
          </div>
          <a href="#solutions" className="scroll-link">Scroll to explore <Arrow /></a>
        </div>
      </div>
    </section>
  );
}
