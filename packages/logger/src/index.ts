const ESCAPE = "\u001b[";
const RESET = `${ESCAPE}0m`;

const COLORS = {
	black: "30",
	red: "31",
	green: "32",
	yellow: "33",
	blue: "34",
	magenta: "35",
	cyan: "36",
	white: "37",
	gray: "90",
} as const;

function color(text: string, colorCode: string) {
	return `${ESCAPE}${colorCode}m${text}${RESET}`;
}

export const logger = {
	isVerbose: false,

	setVerbose(verbose: boolean) {
		this.isVerbose = verbose;
	},

	info(...args: unknown[]) {
		console.log(color("ℹ", COLORS.cyan), ...args);
	},

	success(...args: unknown[]) {
		console.log(color("✔", COLORS.green), ...args);
	},

	warn(...args: unknown[]) {
		console.warn(color("⚠", COLORS.yellow), ...args);
	},

	error(...args: unknown[]) {
		console.error(color("✖", COLORS.red), ...args);
	},

	debug(...args: unknown[]) {
		if (this.isVerbose) {
			console.log(
				color("⚙", COLORS.gray),
				color("[DEBUG]", COLORS.gray),
				...args,
			);
		}
	},

	bold(text: string) {
		return `${ESCAPE}1m${text}${RESET}`;
	},

	dim(text: string) {
		return color(text, COLORS.gray);
	},

	color,
	COLORS,
};
