# Changelog

All notable changes to this integration are documented in this file. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project
uses [semantic versioning](https://semver.org/).

Describe each change under `## [Unreleased]` as you make it. The Release
workflow moves that section under the version it ships, and the section becomes
the notes of the version's GitHub Release.

## [Unreleased]

## [1.1.1] - 2026-12-24

### Security

- Runtime dependency `ws` updated to 8.23.4 (GHSA-37g9-w4hg-h9qr: memory exhaustion through unbounded automatic pong replies).

## [1.1.0] - 2026-12-17

### Added

- First version of the Moonshot Kimi integration, created from the Gladys JavaScript template.
- AI provider (`type: "ai"`): every Gladys AI request (chat, intent router, scenes, weekly digest) is answered by Moonshot's Kimi models, with a main and a fast model.
- Configuration: API key, international or China platform, models, temperature and timeout.

### Changed

- SDK `@gladysassistant/integration-sdk` checked: 0.16.1 is already the latest version.

- Manifest `gladys_version` raised to `>=5.3.0`, the minimum the store requires for `type: "ai"`.

### Removed

- The template's demo devices, weather example, scene trigger, scene action and widget: an AI provider has none.

[Unreleased]: https://github.com/gboulvin/gladys-moonshot-kimi/compare/v1.1.1...HEAD
[1.1.1]: https://github.com/gboulvin/gladys-moonshot-kimi/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/gboulvin/gladys-moonshot-kimi/releases/tag/v1.1.0
