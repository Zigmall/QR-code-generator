# Yarpen Studio — WiFi QR Generator

A client-side React application for creating WiFi access cards. The English-language interface supports light and dark themes, keyboard navigation and a single-column mobile layout.

## Local development

Use Node.js 24 LTS. If you use nvm, run `nvm use` from the project root in each new terminal. If Node 24 is missing, run `nvm install` to install and activate the version in `.nvmrc`.

With Node 24 active, install the dependencies and start Vite:

```sh
npm ci
npm run dev
```

Open the local address printed by Vite.

## Checks and production build

```sh
npm test
npm run lint
npm run build
npm run preview
```

Tests use the Node.js test runner. The build checks TypeScript and generates a static site in `dist/`. Deploy the contents of that directory to a static web host. The preview command serves the production build locally.

## Create and share a card

1. Replace the sample network details with your SSID, security type and password. Select **Hidden network** if applicable.
2. Select **Generate QR Code** to apply the form values. The preview and downloads use the last generated network.
3. Open **Customize card** to change the title, caption or QR size. Enable network name or password display if you want either printed on the card.
4. Select **PNG** or **SVG** to save the QR image, or **Print** to print the complete card. Scan the result using a phone’s camera or WiFi scanner.
5. Select **Reset** to clear the form and preview and restore default card styling.

## Privacy

QR generation and export take place in the browser. Network credentials stay in memory and are cleared when the page reloads. Anyone with the QR image can recover the encoded credentials, even when the printed password is hidden.
