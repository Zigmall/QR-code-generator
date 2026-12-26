# Project Progress

**Last updated:** 2026-12-27

## Current project status

Yarpen Studio generates printable WiFi access cards in the browser. At commit `73ee10e` on `main`, all five unit tests passed, ESLint passed, and Vite produced a production build. The package version is `1.0.0`. The available Git history contains no release tags.

## Completed features

- Generate QR codes for WPA/WPA2, WPA2/WPA3 Personal transition mode, WEP, open and hidden networks. The form validates required fields and byte limits, and the encoder escapes reserved characters.
- Edit the card title, caption and QR size. Choose whether to print the network name or password.
- Download the QR image as PNG or SVG, or print the complete card using a dedicated print layout.
- Use the responsive English interface with light and dark themes, keyboard controls, password visibility and form reset.

## Technology stack

React 19 and TypeScript power the UI. Vite 6 builds the site with Tailwind CSS 4. Lucide React supplies icons and `qrcode.react` renders QR codes. Development uses Node.js 24, npm, ESLint 10 and the Node.js test runner.

## Architecture decisions

- Network details stay in browser memory. QR generation and export run locally, without a backend, database or external QR service.
- The form owns its draft values. Selecting **Generate QR Code** updates the network used by the preview, exports and printout. Card appearance updates independently.
- `src/lib/wifi.ts` owns validation and encoding. `src/lib/exportQr.ts` exports the rendered SVG or rasterizes it to PNG. Both formats inherit the preview’s four-module quiet zone.

## Deployment configuration

Use the Node version in `.nvmrc`, run `npm ci`, then `npm run build`. Publish the contents of `dist/` to a static host. Vite uses its default root base path. The repository specifies neither a hosting provider nor an automated deployment workflow. The live deployment status is unverified.

## Known issues

- Password validation checks presence and maximum byte length. It can accept input that the target network rejects.
- Automated tests cover encoding and validation. Browser downloads, mobile scanning and printed output rely on separate checks.

## Pending tasks

Before a production rollout, confirm the hosting target and URL base path. Record which mobile clients successfully join a test network from a printed card.

## Next steps

Serve the production build with `npm run preview`. Check the PNG, SVG and printed card on the intended devices, including a WPA2/WPA3 transition-mode network. Record the device, outcome and any issue here, omitting network details.
