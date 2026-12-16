// Adapter between Gladys' OpenAI-compatible AI requests and the Moonshot API,
// which speaks the same chat-completions dialect.

import { AI_CHAT_PURPOSES } from '@gladysassistant/integration-sdk';

// The intent router runs before every chat turn and the core gives it 20 s.
const INTENT_TIMEOUT_SECONDS = 15;

/**
 * Pick the model for a request: the cheap one for the intent router.
 */
export function pickModel(config, purpose) {
  return purpose === AI_CHAT_PURPOSES.INTENT_CLASSIFICATION ? config.fast_model : config.model;
}

/**
 * Ask Kimi for a chat completion. `request` is the AiChatRequest of Gladys
 * (no `model`: the models come from the configuration).
 * @param {object} config normalized configuration
 * @param {object} request Gladys' AI chat request
 * @param {typeof fetch} fetchImpl injectable for the tests
 */
export async function askKimi(config, request, fetchImpl = fetch) {
  if (!config.api_key) {
    throw new Error('No Moonshot API key: fill it in the integration configuration.');
  }
  // `categories` and `purpose` are hints for us, not API parameters.
  const { purpose, categories: _categories, ...body } = request;
  const seconds =
    purpose === AI_CHAT_PURPOSES.INTENT_CLASSIFICATION
      ? Math.min(INTENT_TIMEOUT_SECONDS, config.timeout_seconds)
      : config.timeout_seconds;
  const payload = { ...body, model: pickModel(config, purpose), stream: false };
  if (payload.temperature === undefined) {
    payload.temperature = config.temperature;
  }
  let response;
  try {
    response = await fetchImpl(`${config.base_url}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${config.api_key}`,
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(seconds * 1000),
    });
  } catch (err) {
    if (err?.name === 'TimeoutError') {
      throw new Error(`Moonshot did not answer within ${seconds} s.`, { cause: err });
    }
    throw new Error(`Moonshot is unreachable: ${err?.message ?? err}`, { cause: err });
  }
  if (!response.ok) {
    throw new Error(await describeError(response));
  }
  return response.json();
}

// Never include the request (it holds the key and the user's messages).
async function describeError(response) {
  let detail = '';
  try {
    const json = await response.json();
    detail = json?.error?.message ?? '';
  } catch {
    // Not JSON: the status is enough.
  }
  const hint = response.status === 401 ? ' (check the API key)' : '';
  return `Moonshot answered HTTP ${response.status}${hint}${detail ? `: ${detail}` : ''}`;
}
