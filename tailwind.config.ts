import type { Config } from 'tailwindcss';

/**
 * Design tokens. Every colour, type step and radius used in the site is declared
 * here; components never hardcode a hex value. Changing the brand is a change to
 * this file, not a find-and-replace across pages.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ground: { DEFAULT: '#040E1C', raised: '#10283C', edge: '#253E53' },
        paper: { DEFAULT: '#081625', raised: '#0C1E30', edge: '#284054' },
        ink: { DEFAULT: '#F4F9FF', soft: '#C0D0E1', muted: '#9DB3C8', invert: '#F7F9FA' },
        action: '#26DEFA',
        accent: { DEFAULT: '#39E4F8', deep: '#8CF4FF', light: '#65E9FC', wash: '#10334B' },
        copper: { DEFAULT: '#83EBFF', light: '#A7F5FF', wash: '#10334B' },
        signal: { ok: '#5BF4BE', warn: '#FFCF84', crit: '#FFA79E' },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'step--1': ['0.84rem', { lineHeight: '1.5' }],
        'step-0': ['1rem', { lineHeight: '1.65' }],
        'step-1': ['1.15rem', { lineHeight: '1.55' }],
        'step-2': ['clamp(1.35rem,2.2vw,1.6rem)', { lineHeight: '1.3' }],
        'step-3': ['clamp(1.75rem,3.2vw,2.55rem)', { lineHeight: '1.2' }],
        'step-4': ['clamp(2.1rem,4.6vw,3rem)', { lineHeight: '1.12' }],
        'step-5': ['clamp(2.5rem,6vw,4rem)', { lineHeight: '1.06' }],
      },
      maxWidth: { prose: '68ch', shell: '1550px' },
      borderRadius: { card: '8px' },
    },
  },
  plugins: [],
};
export default config;
