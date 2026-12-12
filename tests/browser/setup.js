// Seatbelt denies Chromium's macOS bootstrap registration. Stop once before
// Playwright starts a new browser worker for every affected test.
export default function setup() {
	if (
		process.platform === "darwin" &&
		process.env.CODEX_SANDBOX === "seatbelt"
	) {
		throw new Error(
			"macOS sandbox blocks browser launches. Run npm run verify:docker with Docker access.",
		);
	}
}
