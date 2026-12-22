# Authentication feedback and recovery

This directory contains the demo extensions to [Misbah Ahmad’s original UI](../Misbah-UI-Components/). Screen and component variants reuse her layout, controls and navigation. The additions cover notification banners, field errors, code expiry, retries, resend and verified password recovery.

The build reads the original screens and theme, then applies the variants from this directory **only in the generated copy** under `dist/AuthApp`. The original files stay unchanged.

From the repository root, run `npm test` for the recovery tests or `npm ci` followed by `npm run build` for the browser demo. For Android, run `npm run prepare:android` first and install dependencies inside `dist/AuthApp`.

Use fictional credentials only. This is an in-memory UI demonstration.
