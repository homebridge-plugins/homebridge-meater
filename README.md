<p align="center">
   <a href="https://github.com/homebridge-plugins/homebridge-meater"><img alt="homebridge-meater" src="https://raw.githubusercontent.com/homebridge-plugins/homebridge-meater/latest/branding/Homebridge_x_Meater.png" width="600px"></a>
</p>
<span align="center">

## homebridge-meater

Homebridge plugin to integrate MEATER smart meat thermometers into HomeKit

[![npm](https://img.shields.io/npm/v/@homebridge-plugins/homebridge-meater/latest?label=latest)](https://www.npmjs.com/package/@homebridge-plugins/homebridge-meater)
[![npm](https://img.shields.io/npm/v/@homebridge-plugins/homebridge-meater/beta?label=beta)](https://github.com/homebridge/homebridge/wiki/How-to-Install-Alternate-Plugin-Versions)<br>
[![certified-by-homebridge](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/homebridge/plugins/latest/assets/badges/@homebridge-plugins/homebridge-meater.json&style=flat)](https://github.com/homebridge/plugins/wiki/Certified-by-Homebridge)<br>
[![npm](https://img.shields.io/npm/dt/@homebridge-plugins/homebridge-meater)](https://www.npmjs.com/package/@homebridge-plugins/homebridge-meater)
[![Discord](https://img.shields.io/discord/432663330281226270?color=728ED5&logo=discord&label=hb-discord)](https://discord.gg/bHjKNkN)

</span>

### Plugin Information

- This plugin allows you to view your [MEATER](https://www.meater.com) thermometer readings within HomeKit. The plugin:
  - requires your MEATER account credentials to work
  - connects to the [MEATER Cloud REST API](https://github.com/apption-labs/meater-cloud-public-rest-api) to retrieve probe temperatures
  - exposes internal and ambient temperature sensors for each probe, plus a Cook Refresh switch

### Prerequisites

- To use this plugin, you will need to already have:
  - [Node](https://nodejs.org): latest version of `v22`, `v24` or `v26` - any other major version is not supported.
  - [Homebridge](https://homebridge.io): `v1.11.4` or later, or `v2` - refer to link for more information and installation instructions.

### Setup

- [Installation](https://github.com/homebridge-plugins/homebridge-meater/wiki/Installation)
- [Configuration](https://github.com/homebridge-plugins/homebridge-meater/wiki/Configuration)
- [Beta Version](https://github.com/homebridge-plugins/homebridge-meater/wiki/Beta-Version)
- [Node Version](https://github.com/homebridge-plugins/homebridge-meater/wiki/Node-Version)

### Features

- Turn on the **Cook Refresh** switch when you start cooking. Temperatures only update while it is on. It is off to begin with, and turns itself off if MEATER cannot find the probe.
- Probes are always shown through HomeKit (HAP). There are no Matter accessories yet.

### Help/About

- [Common Errors](https://github.com/homebridge-plugins/homebridge-meater/wiki/Common-Errors)
- [Support Request](https://github.com/homebridge-plugins/homebridge-meater/issues/new/choose)
- [Changelog](https://github.com/homebridge-plugins/homebridge-meater/blob/latest/CHANGELOG.md)

### Credits

- To [@donavanbecker](https://github.com/donavanbecker): the original creator and maintainer of this plugin.
- To the creators/contributors of [Homebridge](https://homebridge.io) who make this plugin possible.

### Disclaimer

- I am in no way affiliated with MEATER or Apption Labs and this plugin is a personal project that I maintain in my free time.
- Use this plugin entirely at your own risk - please see licence for more information.
