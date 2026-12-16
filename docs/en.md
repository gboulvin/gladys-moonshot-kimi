# Moonshot Kimi

Use the Kimi models of [Moonshot AI](https://www.moonshot.ai) as the artificial intelligence of your Gladys assistant. This is a cloud service: it needs an internet connection and a Moonshot API key.

## Installation

1. In Gladys, open **Integrations**, then the external integrations store.
2. Search for **Moonshot Kimi** and click **Install**.
3. Wait for the container to start.

## Configuration

1. Create an API key on the [Moonshot platform](https://platform.moonshot.ai/console/api-keys).
2. In the **Configuration** tab of the integration, paste it in **API key** and pick the platform that issued it (international or China).
3. Optionally change the **main model** (chat and scenes), the **fast model** (routing of each message to its intent), the temperature and the timeout.
4. Save, then select **Moonshot Kimi** as AI provider in the Gladys artificial intelligence settings.

## Usage

Once selected, every AI request of Gladys goes through Kimi: the chat, the intent router, the scene `ai.ask` action and the weekly digest. The integration has no devices, scene triggers, scene actions or widgets: it only answers Gladys.

## Privacy

Moonshot sees every chat message, the history, and the device states needed to answer. Gladys never falls back to another provider if Kimi is unavailable: the reply names the problem instead.

## Help

A question or a problem? Ask on the [Gladys community forum](https://community.gladysassistant.com) or open an issue on the [GitHub repository](https://github.com/gboulvin/gladys-moonshot-kimi/issues).
