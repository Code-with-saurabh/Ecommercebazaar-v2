/**
 * Single source of truth for the Vite dev-server API proxy target.
 * Used by vite.config.mjs; override with VITE_API_PROXY_TARGET when the API
 * runs on another host/port (docker, remote, etc.).
 */

const DEFAULT_TARGET = 'http://localhost:5000';

/** @returns {string} absolute http(s) origin with no trailing slash */
export function resolveProxyTarget(env = process.env) {
  const raw = (env.VITE_API_PROXY_TARGET || DEFAULT_TARGET).trim().replace(/\/+$/, '');
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw new Error(`VITE_API_PROXY_TARGET must be an absolute URL (got ${JSON.stringify(raw)})`);
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error(`VITE_API_PROXY_TARGET must be http(s) (got ${url.protocol})`);
  }
  return url.origin;
}

export default resolveProxyTarget();
