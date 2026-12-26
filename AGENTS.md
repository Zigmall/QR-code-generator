# Repository Guidelines

## Project Structure

Start at `src/main.tsx`, which mounts the React application. `src/App.tsx` manages the generated network and card options. Keep form controls, customization and preview rendering in `src/components/`. Keep payload encoding and image export in `src/lib/`. Global layout, themes and print rules live in `src/styles.css`. The app uses Lucide icons and generates its QR assets at runtime.

## Development Commands

Use Node.js 24 LTS and npm. Run `npm ci` to install the locked dependencies and `npm run dev` to start Vite. Run `npm test` for the network payload tests and `npm run lint` for ESLint. Use `npm run build` to type-check and create the static site in `dist/`. Inspect that build locally with `npm run preview`.

## Coding Style

Use TypeScript, two-space indentation, PascalCase component names and camelCase functions. Share network types from `src/lib/wifi.ts`. Preserve the separation between editable form values and the last generated card. Keep credentials in memory and use synthetic credentials for fixtures and screenshots.

## Testing

Place tests in `tests/*.test.ts` and use the built-in Node.js test runner. Check reserved characters, Unicode byte lengths and open networks when changing encoding. For export changes, decode the saved image and compare it with the expected WiFi payload. Check print preview for interface elements outside the card.

## Commits and Pull Requests

Use short imperative subjects such as `Add PNG export`. Describe the change and verification steps in the pull request, link any related issue, and attach screenshots for visible changes.

## Documentation Maintenance

Review the documentation before each pull request and release. Write updates in English and omit credentials, network payloads and QR images containing access details.

- Update `PROGRESS.md` when features, architecture, deployment settings, known issues or pending work change. Record the verification performed and refresh the last updated date.
- Keep `CHANGELOG.md` aligned with Git history. Summarize notable changes under their commit date, verify hashes with `git log`, and use release labels only for confirmed releases.
- Update `README.md` alongside changes to setup, commands or user workflows. Revise this guide when contributor practices change.
