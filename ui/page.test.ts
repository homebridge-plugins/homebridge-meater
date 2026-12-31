import { openPage } from '@bwp91/plugin-ui-kit/testing'
import { afterEach, describe, expect, it } from 'vitest'

import ui from './main.js'
import sample from './sample.js'

afterEach(() => {
  document.body.innerHTML = ''
})

function open(data = {}) {
  return openPage(ui, {
    ...sample,
    ...data,
  }, 'Meater')
}

describe('the settings page', () => {
  it('keeps all settings as they were when a user looks around and saves', async () => {
    const { click, host } = await open()
    for (const { label } of [...ui.tabs, ui.tabs[0]]) {
      await click(label)
    }
    expect(host.save()).toEqual([
      { platform: 'Meater', ...sample.config },
    ])
  })

  it('gives a new user the first settings', async () => {
    const { click, host } = await open({ config: undefined })
    await click('Continue →')
    expect(host.save()).toEqual([
      {
        platform: 'Meater',
        ...{ name: 'Meater' },
      },
    ])
  })

  it('shows the details of a device', async () => {
    const { click, text } = await open()
    await click('My Devices')
    expect(text()).toContain('Device IDprobe1')
    expect(text()).toContain('Firmware Version2.2.5')
    expect(text()).toContain('Devices that you add to the Home app one by one (external accessories) are not listed here.')
  })
})

describe('the devices in the settings', () => {
  it('go into options.devices, and hide with hide_device', async () => {
    const { choose, click, host } = await open()
    await click('My Devices')
    await choose('Device', 'Right Probe')
    await click('Hide this device from Apple Home')
    expect(host.save()[0].options).toEqual({
      refreshRate: 60,
      devices: [
        ...sample.config.options.devices,
        { id: 'probe2', configDeviceName: 'Right Probe', hide_device: true },
      ],
    })
  })

  it('go away, and leave the other options', async () => {
    const { click, host } = await open()
    await click('My Devices')
    await click('Remove all devices from the config')
    await click('Confirm: Remove all devices from the config')
    expect(host.save()[0].options).toEqual({ refreshRate: 60 })
  })
})
