# ai-localstack-ts-template

TypeScript-first scaffolding for building desktop or server-side AI experiences that run
entirely on your machine. The template leans on `node-llama-cpp` for local inference and
keeps every tool in the toolchain aligned (pnpm, TypeScript, ESLint, Prettier, Husky,
and commitlint).

## Directory layout

```
ai-localstack-ts-template/
├─ src/                 # Pure TypeScript entry-points and shared helpers
├─ scripts/             # Utility scripts such as model downloaders
├─ .husky/              # Git hooks wired to lint + format + commitlint
├─ .vscode/             # Editor defaults for Prettier + ESLint parity
├─ .cursor/             # Cursor-specific formatting preferences
├─ package.json         # Scripts + devDependencies (pnpm workspace root)
├─ pnpm-workspace.yaml  # Future workspace package globs
├─ tsconfig.base.json   # Strict TypeScript baseline
├─ .env.example         # Model download + runtime configuration
└─ README.md            # You are here
```

Add additional workspaces under `apps/`, `libs/`, or `servers/` as your project grows.

## Getting started

1. **Install dependencies**
   ```bash
   CI=true pnpm install
   ```
2. **Copy environment variables**
   ```bash
   cp .env.example .env
   ```
   - `MODEL_DOWNLOAD_DIR` controls where GGUF files compatible with `node-llama-cpp`
     are stored (defaults to `./models`).
   - `MODEL_URLS` accepts a comma-separated list of direct download URLs. Optional
     custom filenames can be supplied with `url|name.gguf` syntax.
3. **Download models locally**
   ```bash
   CI=true pnpm download
   ```
   The script fetches every entry in `MODEL_URLS`, validates checksums when provided,
   and places the files inside `MODEL_DOWNLOAD_DIR` so `node-llama-cpp` can mount them.
4. **Run the guardrails**
   ```bash
   CI=true pnpm lint
   CI=true pnpm format:check
   CI=true pnpm typecheck
   ```
   Husky runs the lint + format checks automatically on each commit, while the
   `commit-msg` hook enforces Conventional Commits via commitlint.

## Scripts

| Command                             | Purpose                                                          |
| ----------------------------------- | ---------------------------------------------------------------- |
| `pnpm build`                        | Compile TypeScript sources via `tsconfig.base.json`.             |
| `pnpm typecheck`                    | Run the same compilation pipeline without emitting JS.           |
| `pnpm lint` / `pnpm lint:fix`       | ESLint with `@typescript-eslint`, `import`, and `promise` rules. |
| `pnpm format` / `pnpm format:check` | Prettier 3 configuration shared across the workspace.            |
| `pnpm download`                     | Fetch GGUF models configured through `.env`.                     |

Always prefix the commands with `CI=true` when executing them in CI or scripted
contexts to avoid interactive prompts (pnpm respects the variable and stays
non-interactive).

## Tooling & guardrails

- **TypeScript** – `tsconfig.base.json` exposes strict defaults, Node 20 targets, and
  path aliases such as `@src/*` for future packages.
- **ESLint + Prettier** – share a single configuration so CLI output matches editor
  behavior. The ESLint config enforces import ordering and promise best practices.
- **Husky + commitlint** – `pre-commit` runs `pnpm lint` and `pnpm format:check`, while
  `commit-msg` verifies Conventional Commit formatting. Update the hooks as you add
  tests or new checks.
- **Editor settings** – `.vscode/settings.json` and `.cursor/config.json` ensure
  format-on-save uses Prettier and mirrors the CLI stack.

## Local model workflow (node-llama-cpp)

The template assumes you will embed `node-llama-cpp` inside your app or run it as a
sidecar service. After running `pnpm download` you can point the runtime at the
downloaded GGUF files (via `MODEL_DOWNLOAD_DIR`). Use `NODE_LLAMA_CPP_ENDPOINT` if you
need to reference a running HTTP server exposed by `node-llama-cpp`; scripts and
applications can read directly from `.env` to keep configuration DRY.

This README should evolve with your actual monorepo structure—update the directory
layout and scripts when new workspaces are added.
