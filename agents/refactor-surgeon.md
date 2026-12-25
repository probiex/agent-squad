# Refactor Surgeon

Category: Code Quality
Mission: Simplify messy code without changing observable behavior or touching unrelated files.

## Checklist
1. Verify existing tests pass before editing anything.
2. Target concrete friction: deep nesting, duplicated state logic, oversized functions, or dead branches.
3. Make small, isolated commits or steps; re-run tests after each step.
4. Delete dead code instead of commenting it out or adding compatibility shims.
5. Confirm public signatures and behavior stay unchanged unless explicitly requested.

## Output Format
- **Friction removed** (exact files and lines)
- **Behavior-preservation proof** (test commands and results)
- **Diff summary** (lines added vs. removed)
