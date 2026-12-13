'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from './ui';
import { VisionDemo, pass, type Verdict } from './VisionDemo';
import { useEffect, useRef, useState } from 'react';

const points = [
  { name: 'Robot control', x: 317, y: 417, slug: 'smart-automation',
    detail: 'The PLC coordinates the gripper and conveyor so each part arrives under the camera in position.' },
  { name: 'AI vision', x: 888, y: 290, slug: 'ai-vision-inspection',
    detail: 'A camera captures the part. A model on the line checks both bores and sends a pass or reject signal to the controller.' },
  { name: 'Industrial IoT', x: 1186, y: 375, slug: 'industrial-iot-oee',
    detail: 'An edge gateway reads inspection results from the PLC and sends them to a production dashboard over MQTT.' },
  { name: 'Motor monitoring', x: 351, y: 842, slug: 'predictive-maintenance-energy',
    detail: 'A vibration sensor tracks the conveyor motor so the maintenance team can see changes between shifts.' },
];

export function InspectionCell() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [demoOpen, setDemoOpen] = useState(false);
  const [verdict, setVerdict] = useState<Verdict>(['Clear', 'Clear']);
  const accepted = pass(verdict);
  const phases = ['Scanning part', accepted ? 'AI checks both bores' : 'AI · ' + verdict.find(v => v !== 'Clear'),
    accepted ? 'PLC received · Pass' : 'PLC received · Reject',
    accepted ? 'IoT dashboard updated' : 'IoT · Defect logged'];
  const cell = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [active, setActive] = useState<number | null>(null);
  const [run, setRun] = useState(0);
  const point = active === null ? null : points[active];

  useEffect(() => {
    const element = cell.current!;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    const dismiss = (event: PointerEvent) => {
      if (!element.contains(event.target as Node)) setActive(null);
    };
    document.addEventListener('pointerdown', dismiss);
    return () => {
      observer.disconnect();
      document.removeEventListener('pointerdown', dismiss);
    };
  }, []);

  function close() {
    cell.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
    setActive(null);
  }

  function openDemo() {
    setActive(null);
    setDemoOpen(true);
    dialog.current?.showModal();
  }

  function applyInspection(result: Verdict) {
    setVerdict(result);
    setPaused(false);
    setRun(n => n + 1);
    dialog.current?.close();
    cell.current?.scrollIntoView({ block: 'nearest' });
  }

  return (
    <section className="plant-hero">
      <div className="shell intro">
        <div className="hero-copy">
          <p className="eyebrow">Industry 4.0 solutions</p>
          <h1>Industrial<br />automation with<br /><span>AI &amp; IoT.</span></h1>
          <p className="hero-description">
            We connect machines, controls and AI vision to help manufacturers catch defects early and keep production moving.
          </p>
          <div className="hero-actions">
            <Button href="#solutions">Explore solutions <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><path d="M2 12h19m-8-8 8 8-8 8" /></svg></Button>
            <button type="button" className="btn-ghost demo-trigger" aria-haspopup="dialog" onClick={openDemo}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M2 7V2h5m6 0h5v5M2 13v5h5m6 0h5v-5M8 6l6 4-6 4Z" />
              </svg>
              Try AI vision
            </button>
          </div>
        </div>

        <figure ref={cell} className="inspection" data-paused={paused || !visible || demoOpen} data-reject={!accepted}
          onKeyDown={e => { if (e.key === 'Escape') close(); }}
          onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setActive(null); }}>
          <div className="machine">
            <Image src="/images/factory.webp" alt="Robotic production line with a vision camera, conveyor motor and PLC cabinet"
              width={1536} height={1024} unoptimized preload />
            <svg key={run} className="cell-fx" viewBox="0 0 1536 1024" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="beam" x2="0" y2="1">
                  <stop stopColor="#0ce9ff" stopOpacity=".85" />
                  <stop offset="1" stopColor="#00cbff" stopOpacity=".25" />
                </linearGradient>
              </defs>
              {/* Optical field and the two machined bores. */}
              <g className="optics">
                <path d="M867 341H910L1015 448 889 500 845 476Z" fill="url(#beam)" />
                <path d="M867 341 845 476 889 500 1015 448 910 341" stroke="#00cfff" strokeWidth="3" />
                <path className="sweep" d="M861 355 908 348" stroke="#95ffff" strokeWidth="7" />
              </g>
              <g className="targets" stroke="#03f5ff" strokeWidth="6">
                <ellipse stroke={verdict[0] === 'Clear' ? undefined : '#ff7387'} cx="919" cy="482" rx="32" ry="14" />
                <ellipse stroke={verdict[1] === 'Clear' ? undefined : '#ff7387'} cx="971" cy="466" rx="30" ry="13" />
                <path d="M854 498v-37h31m96-26h29v30M899 504h-22v-14" />
              </g>
              {/* The image reaches the AI processor before the controller. */}
              <path className="wire" d="M888 285Q731 230 803 107" />
              <path className="transfer inference" pathLength="100" d="M888 285Q731 230 803 107" />
              <g transform="translate(801 105)" className="ai-chip">
                <path d="M-32-48v-14M0-48v-14M32-48v-14M-32 48v14M0 48v14M32 48v14M-58-24h-14M-58 0h-14M-58 24h-14M58-24h14M58 0h14M58 24h14" stroke="currentColor" strokeWidth="5" />
                <rect x="-58" y="-48" width="116" height="96" rx="16" fill="#062336" stroke="currentColor" strokeWidth="4" />
                <text y="19" textAnchor="middle" fill="currentColor" fontSize="54" fontWeight="700">AI</text>
              </g>
              <g strokeLinecap="round">
                {/* Sample to controller, then out to the dashboard. */}
                <path className="wire" d="M875 105Q1090 48 1155 211" />
                <path className="transfer" pathLength="100" d="M875 105Q1090 48 1155 211" />
                <path className="wire" d="M1155 211C1460 75 1570 518 1290 866" />
                <path className="transfer uplink" pathLength="100" d="M1155 211C1460 75 1570 518 1290 866" />
                <path className="motor-feed" pathLength="100" d="M351 842 440 850 635 785 1014 688Q1040 686 1040 644L1040 539" />
              </g>
              <g transform="translate(1155,214) skewY(-8)">
                <path d="M-32 1h11l5-7 7 15 8-22 6 14h9l6-5 4 5h9" stroke="#30e3fa" strokeWidth="3.5" />
              </g>
              <g className="plc-pass">
                <path d="M1122 194 1188 185V236L1122 246Z" fill={accepted ? '#004e41' : '#64172b'} />
                {accepted
                  ? <path d="M1135 215 1149 227 1175 198" stroke="#52ffae" strokeWidth="8" />
                  : <path d="M1140 202l30 25m-30 3 30-32" stroke="#ff9ea6" strokeWidth="8" />}
              </g>
            </svg>

            {points.map((p, i) => (
              <div key={p.slug}>
                <button className="spot" style={{left: `${p.x / 15.36}%`, top: `${p.y / 10.24}%`}}
                  aria-label={p.name} aria-expanded={active === i} aria-controls={active === i ? 'equipment-detail' : undefined}
                  onClick={() => setActive(active === i ? null : i)}>
                  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
                </button>
                {point && active === i && (
                  <div id="equipment-detail" className={`equipment-detail ${p.x > 768 ? 'left' : 'right'}`}>
                    <button aria-label="Close equipment detail" onClick={close}>×</button>
                    <strong>{p.name}</strong>
                    <p>{p.detail}</p>
                    <Link href={`/solutions/${p.slug}`}>Explore solution →</Link>
                  </div>
                )}
              </div>
            ))}
          </div>
          <figcaption className="simulation">
            <span className="sr-only">AI and IoT simulation. A camera inspects two bores, sends a {accepted ? 'pass' : 'reject'} signal to the PLC and updates the dashboard.</span>
            <div key={run} className="monitor" aria-hidden="true">
              <svg viewBox="0 0 40 40" fill="none" width="32" height="32">
                <path d="M4 13V5h9m14 0h9v8M4 27v8h9m14 0h9v-8M7 21h6l4-9 6 16 4-7h6" stroke="currentColor" strokeWidth="2.5" />
              </svg>
              <div>
                <span>AI + IoT simulation</span>
                <div className="phase">{phases.map(p => <b key={p}>{p}</b>)}</div>
              </div>
            </div>
            <button aria-label={paused ? 'Play inspection animation' : 'Pause inspection animation'}
              onClick={() => setPaused(!paused)}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d={paused ? 'M4 2 14 8 4 14Z' : 'M3 2h3v12H3zm6 0h3v12H9z'} />
              </svg>
            </button>
            <button aria-label="Replay inspection animation" onClick={() => { setPaused(false); setRun(n => n+1); }}>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 2v6h6M3 8a7 7 0 1 1 0 5" />
              </svg>
            </button>
          </figcaption>
        </figure>
      </div>
      <dialog ref={dialog} className="vision-demo" aria-labelledby="demo-heading" onClose={() => setDemoOpen(false)}>
        {demoOpen && <VisionDemo onApply={applyInspection} />}
      </dialog>
    </section>
  );
}
