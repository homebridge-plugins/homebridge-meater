# Changelog

All notable changes to this project will be documented in this file. This project uses [Semantic Versioning](https://semver.org/).

## v2.3.0 (Pending Release)

### Changed

- docs: use the new certified by homebridge badge in the readme
- chore(deps): update the antfu eslint config to v11
- fix(ui): show the same logo on the settings page as in the readme
- chore(github): let Dependabot check for updates once a month, with small updates together
- feat(ui): use the shared settings page of the homebridge plugins
- chore: remove ts-node, nodemon and typedoc, which nothing uses
- ci: use the same release workflow as the other plugins
- fix(ui): give the settings page the same look as in the other plugins
- chore(github): use the default code scanning of github, without a workflow file
- chore(lint): turn off three old rules for vue files
- chore(deps): dependency updates

## v2.2.5 (2026-12-27)

### Changed

- chore(deps): dependency updates
- fix(build): list the node.js types in tsconfig, a dependency stopped loading them
- fix: say the login failed when the email or password is wrong
- fix: keep the meater login token out of the debug log
- docs: say temperatures need cook refresh, and probes only use homekit

## v2.2.4 (2026-11-14)

### Changed

- ci: update github actions to their latest versions (#61)
- fix(schema): give the default logging choice a value, so the ui stops flagging it as missing
- docs: say homebridge v1.11.4 or later is supported, not only v2
- chore: leave CLAUDE.md out of the published package
- ci: publish releases with node.js v26, the current lts
- chore(deps): dependency updates

## v2.2.3 (2026-10-18)

### Changed

- chore(deps): dependency updates

## v2.2.2 (2026-08-13)

### Changed

- fix: keep debug warnings, errors and successes out of the log unless debug is on
- chore(deps): dependency updates

## v2.2.1 (2026-08-09)

### Changed

- chore: keep test files out of the published package
- chore(github): run the build and tests in ci, on node 22, 24 and 26
- chore: use the same lint setup across every plugin
- chore: add a changelog:sync script to populate the pending section from the commits
- chore: count a repeated commit subject once when syncing the changelog
- chore(github): check the changelog against the commits in ci
- chore(deps): dependency updates
- chore: restore the original author and remove personal funding links
- docs: add node 26 to the supported node versions
- chore: allow dependency install scripts by package name rather than pinned version, so a version bump cannot silently block a native build
- chore: exclude test files and the test config from the published package
- fix: restore debug logging when the plugin runs in a child bridge
- fix: announce a temperature change again, and keep hap services out of the accessory cache
- fix: keep the same tiles when a device is renamed, instead of adding a duplicate set
- fix: show the per-device refresh rate and logging fields, so a device entry can be saved
- fix: stop two refreshes running at once, and stop polling when homebridge shuts down
- fix: note a clamped probe reading in the debug log, not as a warning on every poll
- fix: remove two rate settings that were echoed back in the log but never used
- fix: recover from a connection dropped mid-response instead of crashing the bridge
- fix: stop writing the access token into the debug log
- fix: stop confirming updateRate and pushRate in the log, when nothing reads either
- fix(schema): offer the allow invalid characters setting in the ui, so it can be turned on
- fix: clamp the poll interval, so a very large refresh rate cannot make it poll every millisecond

## v2.2.0 (2026-07-27)

### Changed

- chore(github): allow the codeql scan to be started manually
- chore(github): stop concurrent release runs racing for the same version
- chore: add the supports-matter keyword
- chore(github): use the shared homebridge action to deprecate past pre-releases
- feat(ui): add, remove and hide devices from the config via the devices tab
- style(ui): standardise the custom ui layout and sync the support tab with the readme
- feat(ui): add a remove all devices action to the my devices tab
- fix(schema): declare required fields the standard way so the homebridge ui stops reporting a config validation failure
- chore: declare the supports-hap transport keyword for the homebridge ui
- chore(deps): dependency updates
- docs(changelog): list every unreleased commit in the pending section

## v2.1.2 (2026-07-20)

### Changed

- fix(schema): give the logging levels clear, distinct names
- chore(deps): dependency updates

## v2.1.1 (2026-07-18)

### Changed

- chore(deps): update dependencies
- chore: add .idea to .gitignore
- chore(github): align workflows, funding and issue templates with the other org plugins
- chore: align npm publishing files with the other org plugins
- chore: standardise the eslint setup with the other org plugins
- refactor: store device instances on their accessories like the other org plugins
- style: apply the standardised lint rules
- chore: standardise the package scripts and publishing config
- chore: update the plugin metadata for the new maintainer
- docs: refresh the readme
- docs: add claude and copilot instructions files
- docs: use the standard org readme banner
- chore(github): update the setup-node action to v7
- chore(deps): dependency updates

## [2.1.0](https://github.com/homebridge-plugins/homebridge-meater/releases/tag/v2.1.0) (2026-05-04)

## What's Changed
* chore(release): prepare v2.1.0 release groundwork
* chore(deps): housekeeping and lockfile maintenance
* feat(matter): add Homebridge Matter support with HAP fallback
* test(matter): add config-gated fallback and selection coverage
* refactor(http): replace undici with native Node HTTP(S) requests
* chore(release): align workflow, config, and changelog for v2.1.0
* fix(device): ensure Cook Refresh switch service is created before characteristic updates (PR #28, PR #33)
* fix(auth): improve API authentication flow, persist token, and improve discovery logging (PR #35)
* fix(temperature): clamp probe temperatures to HomeKit valid range to prevent characteristic validation errors (PR #36)
* test(device): add unit tests for temperature clamping behavior (PR #36)
* docs(workflow): add Copilot beta-branch workflow documentation (PR #34)

Automatic Matter selection now uses Homebridge runtime availability only, with HAP fallback when Matter is unavailable.

**Full Changelog**: https://github.com/homebridge-plugins/homebridge-meater/compare/v2.0.3...v2.1.0

## [2.0.3](https://github.com/homebridge-plugins/homebridge-meater/releases/tag/v2.0.3) (2025-09-18)

## What's Changed
* update dependencies by @Donavan Becker in https://github.com/homebridge-plugins/homebridge-meater/commit/ffe2d39

**Full Changelog**: https://github.com/homebridge-plugins/homebridge-meater/compare/v2.0.2...v2.0.3

# [2.0.2](https://github.com/homebridge-plugins/homebridge-meater/releases/tag/v2.0.2) (2025-03-04)

# *No New Releases During Lent*

### What's Changes
- Housekeeping and updated dependencies.

**Full Changelog**: https://github.com/homebridge-plugins/homebridge-meater/compare/v2.0.1...v2.0.2

# [2.0.1](https://github.com/homebridge-plugins/homebridge-meater/releases/tag/v2.0.1) (2025-01-25)

### What's Changes
- Housekeeping and updated dependencies.

**Full Changelog**: https://github.com/homebridge-plugins/homebridge-meater/compare/v2.0.0...v2.0.1

# [2.0.0](https://github.com/homebridge-plugins/homebridge-meater/releases/tag/v2.0.0) (2025-01-16)

### What's Changes
- This plugins has moved to a scoped plugin under the `@homebridge-plugins` org.
  - Homebridge UI is designed to transition you to the new scoped plugin.

**Full Changelog**: https://github.com/homebridge-plugins/homebridge-meater/compare/v1.1.4...v2.0.0

# [1.1.4](https://github.com/homebridge-plugins/homebridge-meater/releases/tag/v1.1.4) (2024-11-03)

### What's Changed
- Fix refreshRate Issue

**Full Changelog**: https://github.com/homebridge-plugins/homebridge-meater/compare/v1.1.3...v1.1.4

## [1.1.3](https://github.com/homebridge-plugins/homebridge-meater/releases/tag/v1.1.3) (2024-11-03)

### What's Changed
- Housekeeping and updated dependencies.

**Full Changelog**: https://github.com/homebridge-plugins/homebridge-meater/compare/v1.1.2...v1.1.3

## [1.1.2](https://github.com/homebridge-plugins/homebridge-meater/releases/tag/v1.1.2) (2024-09-25)

### What's Changed
- Housekeeping and updated dependencies.

**Full Changelog**: https://github.com/homebridge-plugins/homebridge-meater/compare/v1.1.1...v1.1.2

## [1.1.1](https://github.com/homebridge-plugins/homebridge-meater/releases/tag/v1.1.1) (2024-05-26)

### What's Changed
- Housekeeping and updated dependencies.

**Full Changelog**: https://github.com/homebridge-plugins/homebridge-meater/compare/v1.1.0...v1.1.1

## [1.1.0](https://github.com/homebridge-plugins/homebridge-meater/releases/tag/v1.1.0) (2024-02-13)

### What's Changed
- Added `device` config so that config can be assign on each device.
- Housekeeping and updated dependencies.

**Full Changelog**: https://github.com/homebridge-plugins/homebridge-meater/compare/v1.0.0...v1.1.0

## [1.0.0](https://github.com/homebridge-plugins/homebridge-meater/releases/tag/v1.0.0) (2024-01-31)

### What's Changed
- Release of [homebridge-meater](https://github.com/homebridge-plugins/homebridge-meater) which allows you to see the temperature to your Meater Thermometer throw HomeKit.

**Full Changelog**: https://github.com/homebridge-plugins/homebridge-meater/compare/v0.1.0...v1.0.0

## [0.1.0](https://github.com/homebridge-plugins/homebridge-meater/releases/tag/v0.1.0) (2024-01-12)

### What's Changed
- Initial release of homebridge-meater.
