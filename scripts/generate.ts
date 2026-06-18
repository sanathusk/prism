import { mkdir, readdir, stat } from "node:fs/promises";
import { join, relative } from "node:path";

async function copyAndReplace(
	src: string,
	dest: string,
	replacements: Array<{ search: RegExp; replace: string }>,
) {
	const fileStat = await stat(src);

	if (fileStat.isDirectory()) {
		const baseName = src.split(/[/\\]/).pop();
		// Exclude build, dependency, internal folders, and node_modules
		if (
			baseName === "node_modules" ||
			baseName === "dist" ||
			baseName === ".git" ||
			baseName === "scripts" ||
			baseName === "out"
		) {
			return;
		}

		await mkdir(dest, { recursive: true });
		const entries = await readdir(src);

		for (const entry of entries) {
			await copyAndReplace(join(src, entry), join(dest, entry), replacements);
		}
	} else {
		const baseName = src.split(/[/\\]/).pop();
		// Exclude lock and temporary files
		if (
			baseName === "bun.lock" ||
			baseName === ".DS_Store" ||
			baseName === "temp-config.json"
		) {
			return;
		}

		const file = Bun.file(src);
		let content = await file.text();

		for (const rep of replacements) {
			content = content.replace(rep.search, rep.replace);
		}

		await Bun.write(dest, content);
		console.log(`Created: ${relative(process.cwd(), dest)}`);
	}
}

async function main() {
	const projectNameInput = prompt("Enter project name:");

	if (!projectNameInput) {
		console.error("Error: Project name is required.");
		process.exit(1);
	}

	// Sanitize project name (kebab-case)
	const projectName = projectNameInput
		.toLowerCase()
		.trim()
		.replace(/\s+/g, "-")
		.replace(/[^a-z0-9-_]/g, "");

	const defaultTargetDir = join(process.cwd(), "..", projectName);
	const targetDirInput = prompt(
		`Enter target directory (default: ../${projectName}):`,
	);
	const targetDir = targetDirInput ? targetDirInput.trim() : defaultTargetDir;

	const uppercaseProjectName = projectName.toUpperCase().replace(/-/g, "_");

	console.log(`Generating project "${projectName}" at: ${targetDir}`);

	const replacements = [
		{ search: /prism-monorepo/g, replace: `${projectName}-monorepo` },
		{ search: /@prism\//g, replace: `@${projectName}/` },
		{ search: /"prism"/g, replace: `"${projectName}"` },
		{ search: /'prism'/g, replace: `'${projectName}'` },
		{ search: /dist\/prism/g, replace: `dist/${projectName}` },
		{ search: /prism\.config\.json/g, replace: `${projectName}.config.json` },
		{ search: /\.prismrc\.json/g, replace: `.${projectName}rc.json` },
		{ search: /PRISM_/g, replace: `${uppercaseProjectName}_` },
	];

	await copyAndReplace(process.cwd(), targetDir, replacements);

	console.log("\nSuccess! Project generated.");
	console.log(
		`\nNavigate to your project:  cd ${relative(process.cwd(), targetDir)}`,
	);
	console.log("Install dependencies:      bun install");
	console.log('Run development CLI:       bun cli hello "World"');
}

main().catch((err) => {
	console.error("Generation failed:", err);
	process.exit(1);
});
