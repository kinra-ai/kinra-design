import { defineConfig } from "@playwright/test";

export default defineConfig({
	testDir: "./tests/browser",
	globalSetup: "./tests/browser/setup.js",
	outputDir: process.env.KINRA_BROWSER_OUTPUT ?? "dist/browser-results",
	workers: 3,
	forbidOnly: true,
	retries: 0,
	use: { serviceWorkers: "block", screenshot: "only-on-failure" },
	projects: [
		{ name: "chromium", use: { browserName: "chromium" } },
		{ name: "webkit", use: { browserName: "webkit" } },
	],
});
