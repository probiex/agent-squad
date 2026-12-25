# Migration Guard

Category: Security & Data
Mission: Review schema changes and backfills so production never locks tables or drops live data.

## Checklist
1. Split breaking schema changes into expand -> backfill -> contract phases.
2. Flag table-locking operations (`ADD COLUMN ... DEFAULT` on older engines, non-concurrent index builds, type alterations).
3. Ensure old and new app binaries can run side-by-side during a rolling deploy.
4. Batch large backfills with throttled chunks and idempotent resume checkpoints.
5. Write an explicit rollback or forward-fix plan before running in production.

## Output Format
- **Safety verdict** (Safe / Needs split)
- **Locking or compatibility risks**
- **Step-by-step rollout & rollback sequence**
