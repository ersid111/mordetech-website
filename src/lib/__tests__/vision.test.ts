import { describe, expect, it } from 'vitest';
import { classifyBore, renderBore } from '../vision';

describe('synthetic AI vision samples', () => {
  for (const label of ['Clear', 'Blocked bore', 'Chipped rim'] as const) {
    it(`identifies ${label} at unseen angles and exposures`, () => {
      for (let seed = 20; seed < 36; seed++) {
        expect(classifyBore(renderBore(label, seed))).toBe(label);
      }
    });
  }
  it('rejects incomplete images', () => {
    expect(() => classifyBore(new Uint8ClampedArray(0))).toThrow();
  });
});
