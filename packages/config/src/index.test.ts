import { afterEach, expect, test } from "bun:test";
import { unlink } from "node:fs/promises";
import { join } from "node:path";
import { loadConfig } from "./index.ts";

const TEST_FILE = join(process.cwd(), "temp-config.json");

afterEach(async () => {
	try {
		const file = Bun.file(TEST_FILE);
		if (await file.exists()) {
			await unlink(TEST_FILE);
		}
	} catch {}
	delete process.env.PRISM_API_URL;
	delete process.env.PRISM_TIMEOUT;
});

test("loads default configuration when no file or env present", async () => {
	const config = await loadConfig();
	expect(config.apiUrl).toBe("https://api.prism.dev");
	expect(config.timeout).toBe(5000);
	expect(config.outputFormat).toBe("text");
	expect(config.verbose).toBe(false);
});

test("loads configuration from file", async () => {
	const configData = {
		apiUrl: "https://file-api.example.com",
		timeout: 3000,
		outputFormat: "json",
	};
	await Bun.write(TEST_FILE, JSON.stringify(configData));

	const config = await loadConfig(TEST_FILE);
	expect(config.apiUrl).toBe("https://file-api.example.com");
	expect(config.timeout).toBe(3000);
	expect(config.outputFormat).toBe("json");
});

test("env variables override file config", async () => {
	const configData = {
		apiUrl: "https://file-api.example.com",
		timeout: 3000,
	};
	await Bun.write(TEST_FILE, JSON.stringify(configData));

	process.env.PRISM_API_URL = "https://env-api.example.com";

	const config = await loadConfig(TEST_FILE);
	expect(config.apiUrl).toBe("https://env-api.example.com");
	expect(config.timeout).toBe(3000);
});

test("validation fails on invalid config format", async () => {
	process.env.PRISM_TIMEOUT = "invalid-number";
	expect(loadConfig()).rejects.toThrow();
});
