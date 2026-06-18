import { loadConfig } from "@prism/config";
import { CoreService } from "@prism/core";
import { logger } from "@prism/logger";
import { Command } from "commander";

interface HelloOptions {
	config?: string;
	verbose?: boolean;
	format?: "text" | "json" | "table";
}

export const helloCommand = new Command("hello")
	.description("Greet a user and display configuration info")
	.argument("<name>", "The name of the user to greet")
	.option("-c, --config <path>", "Path to a custom config file")
	.option("-v, --verbose", "Enable verbose debug logging")
	.option("-f, --format <format>", "Output format (json, text, table)")
	.action(async (name: string, options: HelloOptions) => {
		try {
			// 1. Load initial config (from standard search paths or optional config path)
			const config = await loadConfig(options.config);

			// 2. Override config values with command-line flags if provided
			if (options.verbose !== undefined) {
				config.verbose = options.verbose;
			}
			if (options.format !== undefined) {
				config.outputFormat = options.format;
			}

			// Sync logger verbose setting
			logger.setVerbose(config.verbose);

			logger.debug("Active configuration:", config);

			// 3. Initialize CoreService and process
			const service = new CoreService(config);
			logger.info("Starting hello command...");
			const greetingData = await service.getGreeting(name);

			// 4. Print output based on format
			if (config.outputFormat === "json") {
				console.log(JSON.stringify(greetingData, null, 2));
			} else if (config.outputFormat === "table") {
				console.table([
					{ Key: "Message", Value: greetingData.message },
					{ Key: "Timestamp", Value: greetingData.timestamp },
					{ Key: "API URL", Value: greetingData.config.apiUrl },
					{ Key: "Output Format", Value: greetingData.config.outputFormat },
				]);
			} else {
				// Text format
				logger.success(logger.bold(greetingData.message));
				logger.info(logger.dim(`Timestamp: ${greetingData.timestamp}`));
				logger.info(logger.dim(`API Endpoint: ${greetingData.config.apiUrl}`));
			}
		} catch (err) {
			logger.error("An error occurred during execution:", err);
			process.exit(1);
		}
	});
