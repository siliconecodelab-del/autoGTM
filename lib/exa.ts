import Exa from 'exa-js';

// Lazily instantiate the Exa client so that importing this module (e.g. during
// `next build` page-data collection) does not require EXA_API_KEY to be present.
// The client is created on first property access, which only happens at runtime
// when the key is available (injected via Coolify / Docker env).
let _exa: Exa | undefined;

export const exa = new Proxy({} as Exa, {
  get(_target, prop) {
    if (!_exa) {
      const key = process.env.EXA_API_KEY;
      if (!key) {
        throw new Error('EXA_API_KEY is not set');
      }
      _exa = new Exa(key);
    }
    return (_exa as unknown as Record<PropertyKey, unknown>)[prop];
  },
});
