const js = require('@eslint/js');
const globals = require('globals');
const reactHooks = require('eslint-plugin-react-hooks');

module.exports = [
  {
    ignores: [
      'dist/**',
      'node_modules/**',
      'coverage/**',
      // Tailwind v4 CSS-first config is TypeScript; not part of the app bundle
      'tailwind.config.ts',
    ],
  },
  js.configs.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      globals: { ...globals.browser },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      ...(reactHooks.configs.recommended.rules || reactHooks.configs['recommended-latest'].rules),
      // legacy patterns (fetch-on-mount, reset-on-filter-change) trip this new
      // strict rule everywhere; flag instead of blocking until refactored
      'react-hooks/set-state-in-effect': 'warn',
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      'no-undef': 'error',
      eqeqeq: ['warn', 'smart'],
    },
  },
  {
    files: [
      'vite.config.js',
      'vite.config.mjs',
      'eslint.config.js',
      'dev-proxy-target.mjs',
      'dev-proxy-target.test.mjs',
      'scripts/**/*.{js,mjs,cjs}',
      'tests/**/*.{js,mjs,cjs}',
    ],
    languageOptions: { globals: { ...globals.node } },
  },
];
