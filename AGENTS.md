# Repository Guidelines

## Project Structure

This workspace currently contains only this guide. When adding the first implementation, document the application entry point and the locations of source code, tests, and static assets in this section. Keep QR encoding separate from presentation and export code so you can test the encoded content without running the interface.

## Build, Test, and Development

When you add the build tooling, record the exact commands to install dependencies, run the app locally, build a release, and run tests. List the required runtime version and verify each command from a clean checkout. Use the scripts and package manager declared by the project once they are available.

## Coding Style and Naming

Match the indentation and naming conventions in neighboring files. When introducing a language, use its standard formatter and document how to run it. Name files and functions for what they do, such as `encodeQr` or `downloadPng`, using the casing conventions of the chosen language.

## Testing

For changes to QR generation, verify that a scanner decodes the generated image to the exact input. Include a plain-text case and a Unicode case. If the change affects export, scan the saved image as well as the preview. Exercise empty or oversized input according to the app’s expected behavior. Once a test runner is introduced, document the test file naming pattern and any coverage thresholds it enforces.

## Commits and Pull Requests

Use short, imperative commit subjects such as `Add PNG export`. This is a starting convention because Git history is unavailable in this workspace. In pull requests, summarize the change, list the checks you ran, and link any related issue. Include screenshots for visible interface changes and use sample data in screenshots and test fixtures.
