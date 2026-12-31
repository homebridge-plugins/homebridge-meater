<script setup lang="ts">
import { UiCard } from '@bwp91/plugin-ui-kit'
</script>

<template>
  <UiCard title="Before You Continue">
    <ol class="uk-steps">
      <li>
        Download the Meater app from the
        <a href="https://apps.apple.com/us/app/meater-smart-meat-thermometer/id1157416022" target="_blank" rel="noreferrer noopener">App Store</a>
        or the
        <a href="https://play.google.com/store/apps/details?id=com.apptionlabs.meater_app" target="_blank" rel="noreferrer noopener">Play Store</a>.
      </li>
      <li>
        In the app, open <strong>Profile</strong>, then <strong>Preferences</strong>.
      </li>
      <li>
        Tap the <strong>App version</strong> 10 times. This turns on the Developer Options.
      </li>
      <li>
        Open <strong>Developer Options</strong>, and press <strong>Copy to Clipboard</strong> to copy your token.
      </li>
      <li>
        Paste the token into the <strong>Token</strong> setting on the next page.
      </li>
    </ol>
  </UiCard>
</template>
