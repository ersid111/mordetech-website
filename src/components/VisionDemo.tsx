'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { classifyBore, renderBore, size, type Bore } from '@/lib/vision';

const samples: [Bore, Bore][] = [
  ['Clear', 'Clear'],
  ['Clear', 'Blocked bore'],
  ['Chipped rim', 'Clear'],
];

export type Verdict = [Bore, Bore];
export const pass = (result: Verdict) => result.every(label => label === 'Clear');

function CameraView({ pixels, label, side }: { pixels: Uint8ClampedArray; label: Bore; side: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return;
    const frame = ctx.createImageData(size, size);
    pixels.forEach((value, i) => {
      frame.data.set([value * .89, value * .97, value * 1.04, 255], i * 4);
    });
    ctx.putImageData(frame, 0, 0);
  }, [pixels]);

  return (
    <div className="bore" data-clear={label === 'Clear'}>
      <span>{side} bore</span>
      <div className="bore-image">
        <canvas ref={canvas} width={size} height={size} aria-label={`Synthetic ${side} bore`} />
      </div>
      <strong>{label}</strong>
    </div>
  );
}

function inspect(index: number) {
  const [a, b] = samples[index];
  const left = renderBore(a, 21 + index);
  const right = renderBore(b, 31 + index);
  const result: Verdict = [classifyBore(left), classifyBore(right)];
  return { left, right, result, index };
}

export function VisionDemo({ onApply }: { onApply: (result: Verdict) => void }) {
  const [image, setImage] = useState(() => inspect(0));
  return (
    <>
      <form method="dialog">
        <button aria-label="Close AI demo" className="close-demo">×</button>
      </form>
      <p className="eyebrow">AI vision demo</p>
      <h2 className="text-step-3 mt-3" id="demo-heading">Would this part pass?</h2>
      <p className="mt-2 text-ink-soft">Choose a sample. A small AI model checks both openings for blockages and chipped edges.</p>
      <div className="sample-picker" role="group" aria-label="Choose a synthetic part">
        {samples.map((_, i) => (
          <button key={i} aria-pressed={i === image.index} onClick={() => setImage(inspect(i))}>Part 0{i + 1}</button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className="camera-view" key={image.index}>
          <CameraView side="Left" pixels={image.left} label={image.result[0]} />
          <CameraView side="Right" pixels={image.right} label={image.result[1]} />
        </div>
        <div className="verdict">
          <strong className={pass(image.result) ? 'text-signal-ok' : 'text-signal-crit'}>
            {pass(image.result) ? '✓ Pass' : '× Reject'}
          </strong>
          <button onClick={() => onApply(image.result)}>Show on line →</button>
        </div>
      </div>
      <p className="text-ink-muted text-sm">This demo runs in your browser. It compares synthetic images with 24 labelled examples using a nearest-neighbour classifier.</p>
      <Link href="/solutions/ai-vision-inspection" className="mt-3 inline-block text-accent font-semibold hover:underline">
        Explore AI vision inspection →
      </Link>
    </>
  );
}
