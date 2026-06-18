import { join } from "node:path";
import { logger } from "@prism/logger";
import { type Config, ConfigSchema } from "./schema.ts";

export * from "./schema.ts";

/**
 * Loads configuration from file and environment, validates it via Zod,
 * and returns the structured configuration.
 */
export async function loadConfig(configPath?: string): Promise<Config> {
	let fileConfig: Record<string, unknown> = {};

	// Resolve config file path
	const searchPaths = [
		configPath,
		join(process.cwd(), "prism.config.json"),
		join(process.env.HOME || "", ".prismrc.json"),
	].filter((p): p is string => Boolean(p));

	for (const path of searchPaths) {
		try {
			const file = Bun.file(path);
			if (await file.exists()) {
				logger.debug(`Loading configuration from ${path}`);
				const content = await file.text();
				fileConfig = JSON.parse(content);
				break;
			}
		} catch (err) {
			logger.warn(`Failed to parse configuration file at ${path}:`, err);
		}
	}

	// Load from environment variables
	const envConfig: Record<string, unknown> = {};
	if (process.env.PRISM_API_URL) envConfig.apiUrl = process.env.PRISM_API_URL;
	if (process.env.PRISM_TIMEOUT)
		envConfig.timeout = parseInt(process.env.PRISM_TIMEOUT, 10);
	if (process.env.PRISM_OUTPUT_FORMAT)
		envConfig.outputFormat = process.env.PRISM_OUTPUT_FORMAT;
	if (process.env.PRISM_VERBOSE) {
		envConfig.verbose =
			process.env.PRISM_VERBOSE === "true" || process.env.PRISM_VERBOSE === "1";
	}

	// Merge (Environment takes precedence, then File, then Defaults)
	const merged = {
		...fileConfig,
		...envConfig,
	};

	// Validate
	const result = ConfigSchema.safeParse(merged);

	if (!result.success) {
		logger.error("Configuration validation failed:");
		for (const error of result.error.errors) {
			logger.error(`  - ${error.path.join(".")}: ${error.message}`);
		}
		throw new Error("Invalid configuration");
	}

	return result.data;
}
