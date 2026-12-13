// A tiny in-browser k-nearest-neighbours demo for two fixed camera regions.
// All labelled references are synthetic. This is not a production inspection model.
export type Bore = 'Clear' | 'Blocked bore' | 'Chipped rim';
export const size = 160;
const labels: Bore[] = ['Clear', 'Blocked bore', 'Chipped rim'];

// Render a machined surface, dark bore and bevel. Vary camera exposure, part
// alignment and defect orientation between training images and demo samples.
export function renderBore(kind: Bore, seed: number) {
  const pixels = new Uint8ClampedArray(size * size);
  const angle = seed * 2.4;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const exposure = 1 + 0.08 * Math.cos(seed);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = x - size / 2 + 1.4 * sin;
      const dy = y - size / 2 + 1.4 * cos;
      const r = Math.hypot(dx, dy);
      const u = dx * cos + dy * sin;
      const v = dy * cos - dx * sin;
      const grain = Math.sin(x * 7 + y * 23 + seed) * 5 + 3 * Math.sin(5 * y);
      let intensity = 162 + (dx - dy) * 0.2 + grain;
      if (r < 64) intensity = 185 + 36 * Math.cos(Math.atan2(dy, dx) * 3) + 9 * Math.sin(4 * r);
      if (r < 54) intensity = 24 + dy * 0.2 + grain * 0.5;
      if (kind === 'Blocked bore' && r < 54 && u > 7 + 2 * Math.sin(v / 6)) {
        intensity = 127 + grain + v * 0.45;
      }
      if (kind === 'Chipped rim' && u > 48 && u + Math.abs(v) * 0.76 < 69) {
        intensity = 39 + grain;
      }
      pixels[y * size + x] = intensity * exposure;
    }
  }
  return pixels;
}

// Pool the grayscale image into a rotation-invariant feature vector. A blockage
// changes the bright end of the centre histogram, a chip the dark end of the rim.
function features(pixels: Uint8ClampedArray) {
  const inside: number[] = [];
  const rim: number[] = [];
  for (let i = 0; i < pixels.length; i++) {
    const r = Math.hypot(i % size - size / 2, Math.floor(i / size) - size / 2);
    if (r < 48) inside.push(pixels[i]);
    if (r > 56 && r < 62) rim.push(pixels[i]);
  }
  inside.sort((a, b) => a - b);
  rim.sort((a, b) => a - b);
  return [inside[Math.floor(inside.length * 0.8)], rim[Math.floor(rim.length * 0.03)]];
}

function trainingSet() {
  return labels.flatMap(label => Array.from({ length: 8 }, (_, i) => ({
    label, vector: features(renderBore(label, i + 1)),
  })));
}

let references: ReturnType<typeof trainingSet> | undefined;

export function classifyBore(pixels: Uint8ClampedArray): Bore {
  if (pixels.length !== size * size) throw new Error('Expected one square camera sample.');
  references ??= trainingSet();
  const [x, y] = features(pixels);
  const neighbours = references.map(({ vector, label }) => ({
    label, distance: Math.hypot(vector[0] - x, vector[1] - y),
  })).sort((a, b) => a.distance - b.distance);
  const [a, b, c] = neighbours;
  return b.label === c.label ? b.label : a.label;
}
