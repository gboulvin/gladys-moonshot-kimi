import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import { AI_CHAT_PURPOSES, validateAiCompletion } from '@gladysassistant/integration-sdk';
import { normalizeConfig } from '../src/config.js';
import { askKimi } from '../src/kimi.js';

const COMPLETION = { choices: [{ message: { role: 'assistant', content: 'Bonjour' } }] };
const config = normalizeConfig({ api_key: 'sk-secret' });

function stubFetch(status = 200, json = COMPLETION) {
  const calls = [];
  const impl = async (url, init) => {
    calls.push({ url, init, body: JSON.parse(init.body) });
    return { ok: status < 400, status, json: async () => json };
  };
  return { impl, calls };
}

async function gladysWith(fetchImpl, cfg = config) {
  const gladys = createFakeGladys();
  gladys.onAiChat((request) => askKimi(cfg, request, fetchImpl));
  await gladys.connect();
  return gladys;
}

test('a chat request is relayed to Moonshot with the main model and the key', async () => {
  const { impl, calls } = stubFetch();
  const gladys = await gladysWith(impl);
  const ack = await gladys.fake.aiChat({
    messages: [{ role: 'user', content: 'Salut' }],
    purpose: AI_CHAT_PURPOSES.CHAT,
    categories: ['light'],
  });
  assert.equal(ack.success, true);
  assert.deepEqual(validateAiCompletion(ack.data), []);
  assert.equal(calls[0].url, 'https://api.moonshot.ai/v1/chat/completions');
  assert.equal(calls[0].init.headers.Authorization, 'Bearer sk-secret');
  assert.equal(calls[0].body.model, config.model);
  assert.equal(calls[0].body.temperature, config.temperature);
  assert.equal(calls[0].body.purpose, undefined);
  assert.equal(calls[0].body.categories, undefined);
  assert.deepEqual(calls[0].body.messages, [{ role: 'user', content: 'Salut' }]);
  await gladys.disconnect();
});

test('the intent router uses the fast model', async () => {
  const { impl, calls } = stubFetch();
  await askKimi(config, { messages: [], purpose: AI_CHAT_PURPOSES.INTENT_CLASSIFICATION }, impl);
  assert.equal(calls[0].body.model, config.fast_model);
});

test('tools and tool_choice are passed through', async () => {
  const { impl, calls } = stubFetch();
  const tools = [{ type: 'function', function: { name: 'x', parameters: {} } }];
  await askKimi(config, { messages: [], tools, tool_choice: 'auto' }, impl);
  assert.deepEqual(calls[0].body.tools, tools);
  assert.equal(calls[0].body.tool_choice, 'auto');
});

test('a missing API key fails without calling the network', async () => {
  const { impl, calls } = stubFetch();
  await assert.rejects(askKimi(normalizeConfig(), { messages: [] }, impl), /API key/);
  assert.equal(calls.length, 0);
});

test('an HTTP error is reported without leaking the key', async () => {
  const { impl } = stubFetch(401, { error: { message: 'Invalid Authentication' } });
  const gladys = await gladysWith(impl);
  const ack = await gladys.fake.aiChat({ messages: [] });
  assert.equal(ack.success, false);
  assert.match(ack.error, /HTTP 401.*check the API key.*Invalid Authentication/);
  assert.ok(!ack.error.includes('sk-secret'));
  await gladys.disconnect();
});

test('a network failure and a timeout give a clear error', async () => {
  const down = async () => {
    throw new Error('ECONNREFUSED');
  };
  await assert.rejects(askKimi(config, { messages: [] }, down), /unreachable: ECONNREFUSED/);
  const slow = async () => {
    throw Object.assign(new Error('timeout'), { name: 'TimeoutError' });
  };
  await assert.rejects(askKimi(config, { messages: [] }, slow), /did not answer within 100 s/);
});
