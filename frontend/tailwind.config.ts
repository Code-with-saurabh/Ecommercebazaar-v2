import type { Config } from 'tailwindcss';

/**
 * Tailwind CSS v4 is CSS-first: theme tokens live in
 * `src/assets/styles/tailwind.css` (`@theme { ... }`) and are loaded by
 * `@tailwindcss/vite` — this file is NOT auto-loaded.
 *
 * Wire it only if a tool needs a JS/TS config:
 *   @import 'tailwindcss';
 *   @config './tailwind.config.ts';
 *
 * Keep tokens in sync with tailwind.css when either side changes.
 */
const config: Config = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  // No preflight: the Haute Modernist design system (.bz-*, tokens.css) owns reset.
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        bz: {
          bg: '#faf9f6',
          surface: '#ffffff',
          'surface-low': '#f4f3f0',
          hairline: '#e5e4de',
          ink: '#1e1e1e',
          'ink-2': '#4a4a48',
          teal: '#285f51',
          'teal-deep': '#204b40',
          crimson: '#ef233c',
          'crimson-deep': '#b80025',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'Segoe UI', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
