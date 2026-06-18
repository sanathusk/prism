# Prism Monorepo CLI Template

A high-performance monorepo template for building JavaScript/TypeScript CLI applications, powered by Bun and structured for maximum modularity and type-safety. Inspired by [bhvr](https://github.com/stevedylandev/bhvr).

## Tech Stack
* **Runtime & Package Manager**: [Bun](https://bun.sh/)
* **CLI Args Parsing**: [Commander.js](https://github.com/tj/commander.js/)
* **Schema Validation**: [Zod](https://zod.dev/)
* **Linter & Formatter**: [Biome](https://biomejs.dev/)
* **Test Runner**: Bun's native test runner (`bun test`)

---

## Directory Structure

```text
├── apps/
│   └── cli/                    # Executable CLI application
│       └── src/
│           ├── commands/       # Commander command implementations
│           └── index.ts        # CLI Entrypoint (CLI parsing & setup)
│
├── packages/
│   ├── core/                   # Shared business & API client logic
│   ├── config/                 # Zod-validated configuration parser
│   └── logger/                 # Beautiful terminal output utility
│
├── biome.json                  # Root Biome config
├── package.json                # Root workspaces and scripts
└── tsconfig.json               # Shared base TypeScript configurations
```

---

## Commands & Workflows

Ensure you have [Bun](https://bun.sh/) installed, then set up the project:

### 1. Install Dependencies
```bash
bun install
```

### 2. Development (Run the CLI directly)
Run the CLI in development mode using the hot-reloader:
```bash
bun cli hello "Your Name"
```

Customize execution with CLI options:
```bash
bun cli hello "Your Name" --verbose
bun cli hello "Your Name" --format json
bun cli hello "Your Name" --format table
```

### 3. Run Tests
Bun runs all unit tests across all workspace packages instantly:
```bash
bun test
```

### 4. Lint and Format Code
We use Biome for ultra-fast formatting and linting:
```bash
bun run lint      # Check for lint issues
bun run format    # Format all files
bun run check     # Run linter and formatter, applying safe fixes
```

### 5. Build/Compile a Single Binary
You can compile your CLI application into a single, standalone binary executable (no node/bun runtime dependency required for the end user!):
```bash
bun run build
```
This output is saved to `dist/prism`. Try running it directly:
```bash
./dist/prism hello "Prism User"
```

---

## Extending the Monorepo
* **Add a command**: Write a command file under `apps/cli/src/commands/` and register it in `apps/cli/src/index.ts`.
* **Add a shared package**: Create a new folder under `packages/`, initialize a `package.json` with your workspace exports, and add it to references in `apps/cli/package.json` or `packages/core/package.json` using `"workspace:*"`.
* **Load configuration variables**: Add keys to the Zod schema in `packages/config/src/schema.ts` to automatically get environment variables and JSON file parsing validation.
