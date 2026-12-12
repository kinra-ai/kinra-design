import { test, expect } from "@playwright/test";
import { serve, tabControl } from "./support.js";

const key = ".kin-pattern-corner-action__key";
test.beforeEach(async ({ page }) => {
	await serve(page);
	await page.emulateMedia({ reducedMotion: "reduce" });
});

for (const width of [390, 1440]) {
	test(`decision keyboard focus at ${width}px`, async ({ page }, info) => {
		await page.setViewportSize({ width, height: 900 });
		await page.goto("http://design.test/refresh/");
		const frame = page.locator(".refresh-decision");
		await frame.locator("#view-changes").press(tabControl(page));
		const action = frame.locator(key).last();
		await expect(action).toBeFocused();
		await expect(action).toBeInViewport({ ratio: 1 });
		await expect(action).toHaveCSS("outline-style", "solid");
		await frame.screenshot({ path: info.outputPath("decision.png") });
	});
}

test("the footer responds to its own width and keeps both square corners in either direction", async ({
	page,
}) => {
	await page.goto("http://design.test/refresh/");
	await page.evaluate(() => document.fonts.ready);
	const frame = page.locator(".refresh-decision");
	const keys = frame.locator(key);
	const aside = frame.locator("#view-changes");
	await expect(aside).toHaveCSS("border-radius", "6px");
	for (const dir of ["ltr", "rtl"]) {
		await frame.evaluate((el, dir) => (el.dir = dir), dir);
		for (const width of [650, 240]) {
			await frame.evaluate(
				(el, width) => (el.style.width = width + "px"),
				width,
			);
			const box = await frame.boundingBox();
			const [start, end] = await keys.evaluateAll((nodes) =>
				nodes.map((node) => {
					const { left, right, top, bottom, height } =
						node.getBoundingClientRect();
					const s = getComputedStyle(node);
					return {
						left,
						right,
						top,
						bottom,
						height,
						overflow: node.scrollWidth - node.clientWidth,
						curves: [
							s.borderTopLeftRadius,
							s.borderTopRightRadius,
							s.borderBottomRightRadius,
							s.borderBottomLeftRadius,
						].map(parseFloat),
					};
				}),
			);
			const [left, right] = dir === "ltr" ? [start, end] : [end, start];
			expect(left.curves).toEqual([0, 16, 0, 0]);
			expect(right.curves).toEqual([16, 0, 0, 0]);
			expect(left.left).toBeCloseTo(box.x, 0);
			expect(right.right).toBeCloseTo(box.x + box.width, 0);
			expect(start.top).toBe(end.top);
			for (const button of [start, end]) {
				expect(button.height).toBeGreaterThanOrEqual(44);
				expect(button.bottom).toBeCloseTo(box.y + box.height, 0);
				expect(button.overflow).toBeLessThanOrEqual(1);
			}
			const middle = await aside.boundingBox();
			if (width === 240) {
				expect(middle.y + middle.height).toBeLessThan(start.top);
				expect(end.height).toBeGreaterThan(52);
			} else {
				expect(middle.y).toBeGreaterThanOrEqual(start.top);
				expect(middle.x).toBeGreaterThan(left.right);
				expect(middle.x + middle.width).toBeLessThan(right.left);
			}
		}
	}
	await keys.first().press(tabControl(page));
	await expect(aside).toBeFocused();
	await aside.press("Enter");
	const close = page.getByRole("button", { name: "Close", exact: true });
	await expect(close).toBeFocused();
	await expect(close).toHaveCSS("outline-offset", "-6px");
	await expect(close).toHaveCSS("border-bottom-right-radius", "12px");
	await close.press("Enter");
	await expect(aside).toBeFocused();
	await page.keyboard.press(tabControl(page));
	await expect(keys.last()).toBeFocused();
});

test("single actions retain the raised edge and explain disabled and pending states", async ({
	page,
}) => {
	await page.goto("http://design.test/refresh/");
	for (const scheme of ["light", "dark"]) {
		const card = page
			.locator(".kin-card")
			.filter({ has: page.locator("#export-" + scheme) });
		const action = card.locator(key);
		await expect(action).toBeDisabled();
		await expect(action).toHaveAccessibleDescription(
			scheme === "light" ? /Select at least/ : /Preparing 12/,
		);
		await expect(action).toHaveCSS(
			"cursor",
			scheme === "light" ? "not-allowed" : "progress",
		);
		await expect(action).toHaveCSS("border-bottom-right-radius", "12px");
		const box = await card.boundingBox(),
			button = await action.boundingBox();
		expect(button.x + button.width).toBeCloseTo(box.x + box.width, 0);
		expect(button.y + button.height).toBeCloseTo(box.y + box.height, 0);
		const tone = await action.evaluate(
			(node) => getComputedStyle(node).backgroundColor,
		);
		await action.hover();
		await expect(action).toHaveCSS("background-color", tone);
	}
});

test("destructive hover and press keep the modal edge fixed and yield to disabled", async ({
	page,
}) => {
	await page.goto("http://design.test/overlays/");
	await page.locator('[data-open="dialog-confirm"]').press("Enter");
	const danger = page.locator("#dialog-confirm " + key).last();
	const tone = () =>
		danger.evaluate((node) => getComputedStyle(node).backgroundColor);
	await expect(danger).toHaveCSS("transition-duration", "0s");
	const initial = await tone();
	await danger.hover();
	expect(await tone()).not.toBe(initial);
	const box = await danger.boundingBox();
	await page.mouse.down();
	await expect(danger).not.toHaveCSS("box-shadow", "none");
	expect(await danger.boundingBox()).toEqual(box);
	await page.mouse.move(0, 0);
	await page.mouse.up();
	await danger.evaluate((node) => node.setAttribute("aria-disabled", "true"));
	await danger.hover();
	await expect(danger).toHaveCSS("background-color", initial);
	await page.mouse.down();
	await expect(danger).toHaveCSS("box-shadow", "none");
	await page.mouse.up();
});

test("the inset keyboard ring survives forced colours", async ({
	page,
	browserName,
}) => {
	test.skip(
		browserName !== "chromium",
		"Only Chromium emulates forced colours.",
	);
	await page.emulateMedia({ forcedColors: "active" });
	await page.goto("http://design.test/refresh/");
	const keys = page.locator(".refresh-decision " + key);
	await keys.first().press(tabControl(page));
	await page.keyboard.press(tabControl(page));
	await expect(keys.last()).toBeFocused();
	await expect(keys.last()).toHaveCSS("outline-style", "solid");
	await expect(keys.last()).toHaveCSS("outline-offset", "-6px");
	await expect(keys.last()).toHaveCSS("outline-width", "2px");
});

test.describe("touch form", () => {
	test.use({ hasTouch: true, viewport: { width: 320, height: 720 } });

	test("a long translation can submit without turning Reset into a corner", async ({
		page,
	}) => {
		await page.goto("http://design.test/examples/");
		const form = page.locator("#preferences-form");
		const save = form.locator(key);
		const reset = form.getByRole("button", { name: "Reset" });
		await expect(save).toBeDisabled();
		await form.locator('[name="collection"]').fill("Reading list");
		await expect(save).toBeEnabled();
		await save.evaluate(
			(node) => (node.textContent = "Leseeinstellungen speichern"),
		);
		await expect(reset).toHaveCSS("border-radius", "6px");
		const box = await form.boundingBox();
		const button = await save.boundingBox();
		expect(button.width).toBeGreaterThanOrEqual(44);
		expect(button.height).toBeGreaterThanOrEqual(44);
		expect(button.x + button.width).toBeCloseTo(box.x + box.width, 0);
		expect(button.y + button.height).toBeCloseTo(box.y + box.height, 0);
		expect(
			await save.evaluate((node) => node.scrollWidth - node.clientWidth),
		).toBeLessThanOrEqual(1);
		await save.tap();
		await expect(save).toBeDisabled();
		await expect(form.getByRole("status")).toContainText("Preferences saved");
		await reset.tap();
		await expect(form.getByRole("status")).toContainText(
			"Default preferences restored",
		);
	});
});
