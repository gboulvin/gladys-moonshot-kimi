import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeConfig, DEFAULT_CONFIG } from '../src/config.js';

test('normalizeConfig returns the defaults, with no key, when called with no argument', () => {
  assert.deepEqual(normalizeConfig(), { ...DEFAULT_CONFIG, api_key: '' });
});

test('normalizeConfig keeps user values and trims them', () => {
  const config = normalizeConfig({
    api_key: ' sk-x ',
    model: ' kimi-k2 ',
    base_url: 'https://a/v1/',
  });
  assert.equal(config.api_key, 'sk-x');
  assert.equal(config.model, 'kimi-k2');
  assert.equal(config.base_url, 'https://a/v1');
});

test('normalizeConfig falls back to the default on empty or invalid values', () => {
  const config = normalizeConfig({ model: '  ', temperature: 'abc', timeout_seconds: '' });
  assert.equal(config.model, DEFAULT_CONFIG.model);
  assert.equal(config.temperature, DEFAULT_CONFIG.temperature);
  assert.equal(config.timeout_seconds, DEFAULT_CONFIG.timeout_seconds);
});

test('normalizeConfig coerces numeric strings and clamps them to the manifest range', () => {
  assert.equal(normalizeConfig({ temperature: '0.2' }).temperature, 0.2);
  assert.equal(normalizeConfig({ temperature: 5 }).temperature, 1);
  assert.equal(normalizeConfig({ timeout_seconds: 1000 }).timeout_seconds, 110);
  assert.equal(normalizeConfig({ timeout_seconds: 1 }).timeout_seconds, 5);
});
