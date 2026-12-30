import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { defineConfig, type Plugin } from "rolldown";

function findPackageDirectory(moduleId: string): string {
	let directory = dirname(moduleId);

	// Some packages have nested package.json files that only set "type".
	while (
		!existsSync(join(directory, "package.json")) ||
		!JSON.parse(readFileSync(join(directory, "package.json"), "utf8")).name
	) {
		directory = dirname(directory);
	}

	return directory;
}

// The MIT license requires its notice to be distributed with the bundled code.
function thirdPartyLicenses(): Plugin {
	return {
		name: "third-party-licenses",
		generateBundle() {
			const directories = new Set(
				[...this.getModuleIds()]
					.filter((id) => id.includes("/node_modules/"))
					.map(findPackageDirectory),
			);

			const notices = [...directories].sort().map((directory) => {
				const { name, version } = JSON.parse(
					readFileSync(join(directory, "package.json"), "utf8"),
				);

				const license = readdirSync(directory).find((file) =>
					/^licen[cs]e/i.test(file),
				);

				if (!license) throw new Error(`No license file found for ${name}`);

				return `${name}@${version}\n\n${readFileSync(join(directory, license), "utf8").trim()}\n`;
			});

			this.emitFile({
				type: "asset",
				fileName: "THIRD_PARTY_LICENSES.txt",
				source: notices.join("\n---\n\n"),
			});
		},
	};
}

export default defineConfig({
	input: { cli: "src/cli.ts" },
	platform: "node",
	resolve: { extensionAlias: { ".js": [".ts", ".js"] } },
	output: { dir: "dist", format: "esm" },
	plugins: [thirdPartyLicenses()],
});
