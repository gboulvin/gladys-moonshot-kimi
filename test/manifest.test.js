// -----------------------------------------------------------------------------
// Consistency checks between `gladys-assistant-integration.json` and the code.
// The manifest is validated by the store indexer, but nothing there can know
// which handlers the code actually registers — these tests keep both in sync.
// -----------------------------------------------------------------------------

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { DEFAULT_CONFIG } from '../src/config.js';

const manifest = JSON.parse(
  await readFile(new URL('../gladys-assistant-integration.json', import.meta.url), 'utf8'),
);
const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));

// Minimum version of the manifest `gladys_version` range, e.g. [5, 1, 0].
function minGladysVersion() {
  const match = manifest.gladys_version.match(/>=\s*(\d+)\.(\d+)\.(\d+)/);
  assert.ok(match, 'gladys_version must declare a minimum version');
  return match.slice(1).map(Number);
}

function isAtLeast(version, required) {
  for (let i = 0; i < required.length; i += 1) {
    if (version[i] !== required[i]) {
      return version[i] > required[i];
    }
  }
  return true;
}

// Older Gladys releases reject manifests carrying an unknown `type`.
test('type "ai" requires gladys_version >= 5.3.0', () => {
  if (manifest.type === 'ai') {
    assert.ok(isAtLeast(minGladysVersion(), [5, 3, 0]));
  }
});

const LANGS = ['en', 'fr', 'de', 'es'];

// Every multi-language object of the manifest must carry the four languages.
function collectTexts(node, path, out) {
  if (Array.isArray(node)) {
    node.forEach((item, i) => collectTexts(item, `${path}[${i}]`, out));
  } else if (node && typeof node === 'object') {
    for (const [key, value] of Object.entries(node)) {
      if (['label', 'description', 'placeholder'].includes(key)) {
        out.push([`${path}.${key}`, value]);
      } else {
        collectTexts(value, `${path}.${key}`, out);
      }
    }
  }
}

test('the integration is an AI provider, without demo capabilities', () => {
  assert.equal(manifest.type, 'ai');
  for (const field of ['scene_triggers', 'scene_actions', 'widgets', 'actions', 'countries']) {
    assert.equal(manifest[field], undefined, `${field} is not declared`);
  }
  assert.deepEqual(manifest.transports, ['cloud']);
  assert.ok(manifest.categories.includes('assistants'));
});

test('declaring catalog categories requires Gladys >= 4.86.0', () => {
  assert.ok(manifest.categories.length >= 1 && manifest.categories.length <= 3);
  assert.ok(isAtLeast(minGladysVersion(), [4, 86, 0]));
});

test('every text of the manifest is a plain multi-language object in en, fr, de, es', () => {
  const texts = [];
  collectTexts(manifest, 'manifest', texts);
  assert.ok(texts.length > 0);
  for (const [path, value] of texts) {
    assert.equal(typeof value, 'object', `${path} must be a multi-language object`);
    for (const lang of LANGS) {
      assert.ok(value[lang], `${path} lacks "${lang}"`);
    }
  }
});

test('config_schema defaults stay consistent with DEFAULT_CONFIG', () => {
  for (const field of manifest.config_schema) {
    if (field.default !== undefined) {
      assert.equal(DEFAULT_CONFIG[field.key], field.default, `default of ${field.key}`);
    }
  }
});

test('the API key is a secret and sections store no value', () => {
  const key = manifest.config_schema.find((f) => f.key === 'api_key');
  assert.equal(key.type, 'secret');
  for (const section of manifest.config_schema.filter((f) => f.type === 'section')) {
    assert.equal(section.required, undefined);
    assert.equal(section.default, undefined);
    assert.ok(!(section.key in DEFAULT_CONFIG));
    for (const link of section.links ?? []) {
      assert.match(link.url, /^https:\/\//);
    }
  }
});

test('the manifest version is the package version, and the image is tagged with it', () => {
  assert.equal(manifest.version, pkg.version);
  assert.ok(manifest.docker_image.endsWith(`:${manifest.version}`));
});

test('the catalog description holds 10 to 100 characters per language', () => {
  for (const lang of LANGS) {
    const text = manifest.description[lang];
    assert.ok(text, `description.${lang} is missing`);
    assert.ok(text.length >= 10 && text.length <= 100, `description.${lang}: ${text.length}`);
  }
});
