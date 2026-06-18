#!/usr/bin/env bun
import { Command } from "commander";
import { helloCommand } from "./commands/index.ts";

const program = new Command();

program
	.name("prism")
	.description("A high-performance Bun CLI application template")
	.version("1.0.0");

// Register commands
program.addCommand(helloCommand);

// Parse arguments
program.parse(process.argv);
