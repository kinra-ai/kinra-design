import { test, expect } from "@playwright/test";
import { serve, tabControl } from "./support.js";

// Exercise the catalog's copies, including the face markup it renders at build time.
const key = "#key-demo .kin-pattern-corner-key";
const action = ".kin-pattern-corner-action__key";
const part = (name) => `.kin-pattern-corner-key__${name}`;

test.beforeEach(async ({ page }) => {
	await serve(page);
	await page.goto("http://design.test/refresh/");
	// Focusing a key must finish scrolling before the pointer lands on it.
	await page.evaluate(() => {
		document.documentElement.style.scrollBehavior = "auto";
	});
});

// Physical corners in reading order, so the assertions also check mirroring.
const corners = (nodes) =>
	nodes.evaluateAll((nodes) =>
		nodes.map((node) => {
			const s = getComputedStyle(node);
			return [
				s.borderTopLeftRadius,
				s.borderTopRightRadius,
				s.borderBottomLeftRadius,
				s.borderBottomRightRadius,
			].map(parseFloat);
		}),
	);

const paths = (button) =>
	button
		.locator("path")
		.evaluateAll((paths) => paths.map((p) => p.getAttribute("d")));
const defaultPath = "M16 1H47V40A7 7 0 0 1 40 47H1V16A15 15 0 0 1 16 1Z";

test("both traces and the inset focus follow each bend without resizing the key", async ({
	page,
}) => {
	const button = page.locator(key);
	await page.locator("#key-face").selectOption("working");
	const check = async (radii, path) => {
		await expect.poll(() => paths(button)).toEqual([path, path]);
		await page.locator("#key-draft").press(tabControl(page));
		await expect(button).toBeFocused();
		const rings = button.locator(`${part("base")}, ${part("fill")}`);
		expect(await corners(rings)).toEqual([radii, radii]);
		for (const ring of await rings.all()) {
			await expect(ring).toHaveCSS("outline-offset", "-6px");
			await expect(ring).toHaveCSS("outline-style", "solid");
		}
	};
	await check([16, 0, 0, 8], defaultPath);
	await page.locator("#key-square").check();
	await check([16, 0, 0, 0], "M16 1H47V47H1V16A15 15 0 0 1 16 1Z");
	await page.locator("#key-rtl").check();
	await check([0, 16, 0, 0], "M32 1H1V47H47V16A15 15 0 0 0 32 1Z");
	await page.locator("#key-square").uncheck();
	await check(
		[0, 16, 8, 0],
		"M32 1H1V40A7 7 0 0 0 8 47H47V16A15 15 0 0 0 32 1Z",
	);
	await button.evaluate((node) =>
		node.style.setProperty("--kin-radius-sheet", "12px"),
	);
	await check(
		[0, 12, 8, 0],
		"M36 1H1V40A7 7 0 0 0 8 47H47V12A11 11 0 0 0 36 1Z",
	);
	await page.locator("#key-face").selectOption("queue");
	await page.emulateMedia({ reducedMotion: "reduce" });
	await expect(button).toHaveAccessibleName("Queue message");
	await expect(button.locator("path").last()).toHaveCSS(
		"stroke-dasharray",
		"none",
	);
	await expect
		.poll(() =>
			button.evaluate((node) => node.getAnimations({ subtree: true }).length),
		)
		.toBe(0);
});

// Resolve the role in the same scheme as the specimen, including translucent lifts.
const colour = (page, role) =>
	page.evaluate((role) => {
		const probe = document.createElement("span");
		probe.style.backgroundColor = `var(--kin-${role})`;
		document.body.append(probe);
		const value = getComputedStyle(probe).backgroundColor;
		probe.remove();
		return value;
	}, role);

for (const scheme of ["dark", "light"]) {
	test(`hover answers in tone, not position, on ${scheme}`, async ({
		page,
	}) => {
		await page.locator(`[data-scheme="${scheme}"]`).press("Enter");
		const button = page.locator(key);
		const base = button.locator(part("base"));
		const fill = button.locator(part("fill"));
		await button.hover();
		await expect(base).toHaveCSS(
			"background-color",
			await colour(page, "surface-lift"),
		);
		await page.locator("#key-face").selectOption("working");
		await button.hover();
		await expect(base).toHaveCSS(
			"background-color",
			await colour(page, "surface-lift-hover"),
		);
		await page.locator("#key-draft").fill("A draft");
		await page.mouse.move(0, 0);
		await expect(fill).toHaveCSS(
			"background-color",
			await colour(page, "color-primary"),
		);
		await button.hover();
		await expect(fill).toHaveCSS(
			"background-color",
			await colour(page, "color-primary-strong"),
		);
		for (const glyph of await button.locator(part("glyph")).all()) {
			await expect(glyph).toHaveCSS("translate", "none");
			await expect(glyph).toHaveCSS("transform", "none");
		}
		await page.mouse.down();
		const ink = fill.locator(part("glyph"));
		await expect(ink).toHaveCSS("opacity", "0.7");
		await expect(ink).toHaveCSS("scale", "none");
		await page.mouse.up();
	});
}

test("the quiet way back mirrors the confirmation on cards and dialogs", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	const card = page.locator(".refresh-actions .kin-card");
	const pair = async (surface, outer) => {
		const buttons = surface.locator(action);
		const start = [0, 16, outer, 0];
		const end = [16, 0, 0, outer];
		expect(await corners(buttons)).toEqual([start, end]);
		await surface.evaluate((node) => (node.dir = "rtl"));
		expect(await corners(buttons)).toEqual([end, start]);
		await buttons.first().press(tabControl(page));
		await expect(buttons.last()).toHaveCSS("outline-offset", "-6px");
	};
	await pair(card, 8);
	await card.locator(action).last().hover();
	await expect(card.locator(action).last()).toHaveCSS(
		"background-color",
		await colour(page, "tint-primary-hover"),
	);
	await page.locator("#open-corner-dialog").press("Enter");
	const dialog = page.locator("#corner-dialog");
	await pair(dialog, 12);
	await dialog.locator(action).last().hover();
	await expect(dialog.locator(action).last()).toHaveCSS(
		"background-color",
		await colour(page, "color-primary-strong"),
	);
});

test("forced colours keep the inset ring and stroke ink on each ground", async ({
	page,
	browserName,
}) => {
	test.skip(
		browserName !== "chromium",
		"Only Chromium emulates forced colours.",
	);
	await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
	const button = page.locator(key);
	const [canvas, highlight, inverse, muted] = await page.evaluate(() => {
		const probe = document.createElement("span");
		document.body.append(probe);
		const colours = ["Canvas", "Highlight", "HighlightText", "GrayText"].map(
			(value) => {
				probe.style.color = value;
				return getComputedStyle(probe).color;
			},
		);
		probe.remove();
		return colours;
	});
	await expect(button.locator("b").first()).toHaveCSS(
		"background-color",
		muted,
	);
	await page.locator("#key-face").selectOption("queue");
	await page.locator("#key-draft").press(tabControl(page));
	const base = button.locator(part("base"));
	const fill = button.locator(part("fill"));
	await expect(base).toHaveCSS("background-color", canvas);
	await expect(base).toHaveCSS("outline-color", highlight);
	await expect(button.locator("path").first()).toHaveCSS("stroke", highlight);
	await expect(fill).toHaveCSS("background-color", highlight);
	await expect(fill).toHaveCSS("outline-color", inverse);
	await expect(fill.locator("b").first()).toHaveCSS(
		"background-color",
		inverse,
	);
	await expect(fill.locator("path")).toHaveCSS("stroke", inverse);
});

test.describe("without script", () => {
	test.use({ javaScriptEnabled: false });
	test("every face keeps its action and work light", async ({ page }) => {
		const keys = page.locator(".refresh-faces button");
		await expect(keys).toHaveCount(11);
		const faces = (selector) =>
			keys
				.and(page.locator(selector))
				.evaluateAll((nodes) => nodes.map((node) => node.dataset.face).sort());
		expect(await faces(":enabled")).toEqual([
			"command",
			"queue",
			"send",
			"shell",
			"working",
		]);
		expect(await faces('[data-trace="live"]')).toEqual([
			"queue",
			"uploading",
			"working",
		]);
		expect(await faces('[data-trace="muted"]')).toEqual(["sending"]);
		expect(await faces("[data-lit]")).toEqual(["queue"]);
		const queue = page.locator('.refresh-faces [data-face="queue"]');
		await expect(queue).toHaveAccessibleName("Queue message");
		await expect(queue.locator(part("fill"))).toHaveCSS(
			"clip-path",
			/^inset\(0/,
		);
		expect(await paths(queue)).toEqual([defaultPath, defaultPath]);
		await queue.evaluate((node) => (node.dir = "rtl"));
		for (const trace of await queue.locator("svg").all()) {
			await expect(trace).toHaveCSS("transform", /^matrix\(-1,/);
		}
	});
});
