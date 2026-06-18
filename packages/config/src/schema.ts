import { z } from "zod";

export const ConfigSchema = z.object({
	apiUrl: z.string().url().default("https://api.prism.dev"),
	timeout: z.number().int().positive().default(5000),
	outputFormat: z.enum(["json", "text", "table"]).default("text"),
	verbose: z.boolean().default(false),
});

export type Config = z.infer<typeof ConfigSchema>;
