import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolveProxyTarget } from './dev-proxy-target.mjs';

test('defaults to local API on 5000', () => {
  assert.equal(resolveProxyTarget({}), 'http://localhost:5000');
});

test('honours VITE_API_PROXY_TARGET and strips trailing slash', () => {
  assert.equal(
    resolveProxyTarget({ VITE_API_PROXY_TARGET: 'https://api.example.com/' }),
    'https://api.example.com'
  );
});

test('rejects relative or non-http targets', () => {
  assert.throws(() => resolveProxyTarget({ VITE_API_PROXY_TARGET: '/api' }), /absolute URL/);
  assert.throws(() => resolveProxyTarget({ VITE_API_PROXY_TARGET: 'ftp://x' }), /http\(s\)/);
});
