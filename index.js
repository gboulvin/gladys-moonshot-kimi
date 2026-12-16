// Entry point: SDK wiring only. The Moonshot logic lives in src/kimi.js.
// The SDK reads GLADYS_HOST_API_URL, GLADYS_INTEGRATION_TOKEN and
// GLADYS_INTEGRATION_SELECTOR from the environment.

import { GladysIntegration, logger } from '@gladysassistant/integration-sdk';
import { normalizeConfig } from './src/config.js';
import { askKimi } from './src/kimi.js';

const gladys = new GladysIntegration();

// Hot-reloaded configuration (never log it: it holds the API key).
let config = normalizeConfig();

// Registered before connect(), as the SDK requires.
gladys.onAiChat(async (request) => {
  logger.info(`onAiChat (purpose: ${request.purpose ?? 'chat'})`);
  return askKimi(config, request);
});

gladys.onConfigUpdated(async (newConfig) => {
  config = normalizeConfig(newConfig);
  await reportStatus();
});

gladys.on('connected', async () => {
  try {
    config = normalizeConfig(await gladys.getConfig());
    await reportStatus();
  } catch (err) {
    logger.error('Post-connection initialization failed', err);
  }
});

// Application-level status shown in the Configuration screen.
async function reportStatus() {
  if (config.api_key) {
    await gladys.setConnectionStatus(true);
  } else {
    await gladys.setConnectionStatus(false, {
      en: 'Fill in your Moonshot API key.',
      fr: 'Renseignez votre clé d’API Moonshot.',
      de: 'Geben Sie Ihren Moonshot-API-Schlüssel ein.',
      es: 'Introduzca su clave de API de Moonshot.',
    });
  }
}

gladys.handleShutdown((signal) => {
  logger.info(`Received ${signal} -> graceful shutdown`);
});

logger.info('Starting the Moonshot Kimi integration...');
gladys.connect().catch((err) => {
  logger.error('Initial connection failed', err);
  process.exit(1);
});
