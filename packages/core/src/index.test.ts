import { expect, test } from "bun:test";
import type { Config } from "@prism/config";
import { CoreService } from "./index.ts";

const mockConfig: Config = {
	apiUrl: "https://api.prism.dev",
	timeout: 5000,
	outputFormat: "json",
	verbose: false,
};

test("CoreService formats greeting message correctly", async () => {
	const service = new CoreService(mockConfig);
	const result = await service.getGreeting("Sanath");
	expect(result.message).toContain("Hello, Sanath!");
	expect(result.config.apiUrl).toBe("https://api.prism.dev");
	expect(result.config.outputFormat).toBe("json");
});
