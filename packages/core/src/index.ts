import type { Config } from "@prism/config";
import { logger } from "@prism/logger";

export interface HelloData {
	message: string;
	timestamp: string;
	config: {
		apiUrl: string;
		outputFormat: string;
	};
}

export class CoreService {
	constructor(private config: Config) {
		logger.setVerbose(config.verbose);
	}

	/**
	 * Processes a greeting message using configuration variables.
	 */
	public async getGreeting(name: string): Promise<HelloData> {
		logger.debug(`Generating greeting for: ${name}`);

		// Simulate API delay
		logger.debug(
			`Simulating api call to ${this.config.apiUrl} with timeout ${this.config.timeout}ms`,
		);
		await new Promise((resolve) => setTimeout(resolve, 50));

		const message = `Hello, ${name}! Welcome to the Prism CLI template.`;
		logger.debug("Greeting generated successfully");

		return {
			message,
			timestamp: new Date().toISOString(),
			config: {
				apiUrl: this.config.apiUrl,
				outputFormat: this.config.outputFormat,
			},
		};
	}
}
