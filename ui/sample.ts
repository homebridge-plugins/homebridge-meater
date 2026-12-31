import type { Sample } from '@bwp91/plugin-ui-kit/testing'

/** Made-up data for the tests and for `npm run ui:preview`. */
export default {
  config: {
    name: 'Meater',
    token: 'secret',
    options: {
      refreshRate: 60,
      devices: [
        { id: 'probe1', configDeviceName: 'Left Probe', logging: 'debug' },
      ],
    },
  },
  accessories: [
    {
      UUID: '1',
      displayName: 'Left Probe',
      context: {
        device: { id: 'probe1' },
        FirmwareRevision: '2.2.5',
      },
    },
    {
      UUID: '2',
      displayName: 'Right Probe',
      context: {
        device: { id: 'probe2' },
      },
    },
  ],
} satisfies Sample
