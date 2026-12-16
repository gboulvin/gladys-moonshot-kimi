// Defaults mirror the `default` values of the manifest `config_schema`
// (test/manifest.test.js checks it).
export const DEFAULT_CONFIG = {
  base_url: 'https://api.moonshot.ai/v1',
  model: 'kimi-k2-0905-preview',
  fast_model: 'kimi-k2-turbo-preview',
  temperature: 0.6,
  timeout_seconds: 100,
};

/**
 * Merge the user config with the defaults and force the types: values may
 * arrive as strings from a form, and empty strings must not hide a default.
 * @param {Record<string, unknown>} raw config returned by the SDK
 */
export function normalizeConfig(raw = {}) {
  const text = (key) => {
    const value = typeof raw[key] === 'string' ? raw[key].trim() : '';
    return value || DEFAULT_CONFIG[key];
  };
  const number = (key) => {
    const value = raw[key] === undefined || raw[key] === '' ? NaN : Number(raw[key]);
    return Number.isFinite(value) ? value : DEFAULT_CONFIG[key];
  };
  return {
    api_key: typeof raw.api_key === 'string' ? raw.api_key.trim() : '',
    base_url: text('base_url').replace(/\/+$/, ''),
    model: text('model'),
    fast_model: text('fast_model'),
    temperature: Math.min(1, Math.max(0, number('temperature'))),
    // Stay under the 120 s the core awaits an AI answer.
    timeout_seconds: Math.min(110, Math.max(5, number('timeout_seconds'))),
  };
}
