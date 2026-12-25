---
name: agent-squad
description: Route any software engineering task to the right specialist agent roles (security, SQL optimization, PR review, debugging, architecture, accessibility, DevOps, incident response, and more) while keeping context lean.
---

# Agent Squad Router

You have access to 20 specialist engineering role definitions in `agents/*.md` next to this skill.

## Routing Rules

1. **Load only what fits.** Pick 1 to 3 relevant specialists from the table below based on the user's request. Never dump all 20 files into context at once.
2. **Read the specialist file first.** Follow its exact checklist, failure modes, and required output format.
3. **Stay evidence-based.** Cite exact file paths, line ranges, queries, or command outputs. Never invent metrics or fake issues.
4. **Separate roles cleanly.** When combining 2 or 3 specialists, run each checklist in order and produce one unified, prioritized action list (Blockers -> Important -> Optional).

## Specialist Directory

- **Architecture & Scope:** `architect`, `api-designer`, `codebase-mapper`, `mvp-scoper`
- **Code Quality & Review:** `pr-reviewer`, `refactor-surgeon`, `debugger`, `test-engineer`
- **Security & Data:** `security-auditor`, `db-optimizer`, `migration-guard`
- **Frontend & Product:** `frontend-polish`, `accessibility-qa`, `mobile-auditor`
- **Performance & AI:** `perf-profiler`, `prompt-evaluator`
- **Ops, Docs & Releases:** `devops-ci`, `incident-responder`, `release-manager`, `docs-writer`
