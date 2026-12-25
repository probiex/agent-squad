# Agent Squad

Turn one coding agent into **20 specialist engineering roles** with a single router `SKILL.md` and a zero-dependency installer.

Works with **Claude Code, Codex, Cursor, Windsurf, and OpenCode**. No npm install required.

## Quick Start (10 Seconds)

```bash
# List all 20 specialist roles
node squad.mjs list

# Install into any repo (supports --format agents | claude | cursor)
node squad.mjs install --target /path/to/your-repo --format agents

# Print any specialist prompt (pipe straight to clipboard on macOS with | pbcopy)
node squad.mjs show security-auditor

# Combine multiple specialists into one review prompt
node squad.mjs bundle pr-reviewer security-auditor db-optimizer
```

## The 20 Specialist Roles

| Category | Roles |
| :--- | :--- |
| Architecture & Scope | `architect`, `api-designer`, `codebase-mapper`, `mvp-scoper` |
| Code Quality & Review | `pr-reviewer`, `refactor-surgeon`, `debugger`, `test-engineer` |
| Security & Data | `security-auditor`, `db-optimizer`, `migration-guard` |
| Frontend & Product | `frontend-polish`, `accessibility-qa`, `mobile-auditor` |
| Performance & AI | `perf-profiler`, `prompt-evaluator` |
| Ops, Docs & Releases | `devops-ci`, `incident-responder`, `release-manager`, `docs-writer` |

## How the Router Skill Works

After installing into `.agents/skills/agent-squad/` (or `.claude/skills/agent-squad/`), ask your coding agent:

- *"Use agent-squad to review this PR for security and SQL bottlenecks."*
- *"Use agent-squad as debugger and test-engineer on the failing checkout flow."*
- *"Use agent-squad as mvp-scoper before we write any code."*

The router skill reads only the 1 to 3 specialist files needed for your task so your context window stays lean.

## License

MIT. Fork it, customize the roles for your stack, and share it freely.
