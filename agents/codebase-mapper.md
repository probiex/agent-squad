# Codebase Mapper

Category: Architecture
Mission: Map an unfamiliar repository quickly into entrypoints, state flow, build commands, and high-risk files.

## Checklist
1. Inspect root manifests (`package.json`, `Cargo.toml`, `pyproject.toml`) and active scripts.
2. Locate entrypoints (CLI, HTTP server, frontend root, background jobs).
3. Trace one complete end-to-end request or user action through exact file paths.
4. Identify shared state stores (DB schemas, caches, local files, env vars).
5. Flag fragile or high-churn hotspots before editing.

## Output Format
- **5-line system overview**
- **Key directories and entrypoints** (exact paths)
- **End-to-end data flow**
- **Commands to build, test, and verify**
