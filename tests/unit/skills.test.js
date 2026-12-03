import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";

// Kin's skills route through the standard and hold no values of their own, so
// what can go stale is where they point. Products read skills/ from the
// package they pin; .kin-go/skills/ serves work in this repository.
const repo = new URL("../../", import.meta.url);
const read = (file) => readFileSync(new URL(file, repo), "utf8");
const packageJson = JSON.parse(read("package.json"));

const skills = ["skills", ".kin-go/skills"].flatMap((root) =>
	readdirSync(new URL(`${root}/`, repo)).map((name) => ({
		root,
		name,
		text: read(`${root}/${name}/SKILL.md`),
	})),
);

// What a skill may cite by name: a section of a document it reads, or a
// column of one of the standard's tables.
const documents = ["docs/motion.md", "docs/principles.md", "docs/adoption.md"]
	.map(read)
	.join("\n");
const headings = new Set(
	[...documents.matchAll(/^#+ (.+)$/gm)].map((match) => match[1].trim()),
);
const columns = new Set(
	[...documents.matchAll(/^\| *([^|]+?) *\|/gm)].map((match) => match[1]),
);

test("products' skills ship with the package", () => {
	assert.ok(packageJson.files.includes("skills"));
});

for (const { root, name, text } of skills) {
	const where = `${root}/${name}`;
	const front = text.match(/^---\n([\s\S]*?)\n---\n/);

	test(`${where} names itself and says when it applies`, () => {
		assert.ok(front, `${where} opens with front matter`);
		assert.match(front[1], new RegExp(`^name: ${name}$`, "m"));
		const description = front[1].match(/^description: (.+)$/m)?.[1] ?? "";
		assert.ok(description.length > 0 && description.length <= 1024);
	});

	test(`${where} cites only sections that exist`, () => {
		// A section is cited in double quotes and begins with a capital.
		for (const [, quoted] of text.matchAll(/"([A-Z][^"]*)"/g)) {
			const cited = quoted.replace(/\s+/g, " ");
			assert.ok(
				headings.has(cited) || columns.has(cited),
				`${where} cites "${cited}", which no heading or table column carries`,
			);
		}
	});

	test(`${where} points only at files that exist`, () => {
		for (const [, file] of text.matchAll(
			/`(?:node_modules\/@kinra\/web\/)?((?:docs|src|scripts)\/[\w./-]+)`/g,
		)) {
			assert.ok(existsSync(new URL(file, repo)), `${where} names ${file}`);
		}
		if (root === "skills") {
			for (const [, file] of text.matchAll(
				/node_modules\/@kinra\/web\/([\w.-]+)/g,
			)) {
				assert.ok(
					packageJson.files.includes(file),
					`${where} reads ${file} from the package, which does not ship it`,
				);
			}
		}
	});
}
