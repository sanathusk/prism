import { expect, test } from "bun:test";
import { logger } from "./index.ts";

test("logger controls verbose status", () => {
	logger.setVerbose(true);
	expect(logger.isVerbose).toBe(true);

	logger.setVerbose(false);
	expect(logger.isVerbose).toBe(false);
});

test("logger styles text correctly", () => {
	const styled = logger.bold("test");
	expect(styled).toContain("test");
});
