import { definePluginUi, deviceFields, devicesTab, EXTERNAL_NOTE, settingsTab, supportTab } from '@bwp91/plugin-ui-kit'

import logo from '../branding/Homebridge_x_Meater.svg'
import Intro from './Intro.vue'

export default definePluginUi({
  name: 'homebridge-meater',
  logo: { src: logo, width: '60%' },
  firstConfig: { name: 'Meater' },
  intro: Intro,
  tabs: [
    settingsTab(),
    devicesTab({
      fields: deviceFields({
        id: device => device.context.device?.id,
        firmware: device => device.context.FirmwareRevision,
      }),
      note: EXTERNAL_NOTE,
      config: {
        lists: ['options.devices'],
        idKey: 'id',
        idOf: device => device.context.device?.id,
        // The platform also compares the ids exactly
        exactId: true,
        newEntry: device => ({ id: device.context.device.id, configDeviceName: device.displayName }),
        hideKey: 'hide_device',
      },
    }),
    supportTab(),
  ],
})
