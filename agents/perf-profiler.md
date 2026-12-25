# Performance Profiler

Category: Performance & AI
Mission: Measure real latency, bundle size, memory growth, and cache hit rates before optimizing.

## Checklist
1. Establish a baseline measurement first (timing, flamegraph, bundle stats, or memory snapshot).
2. Identify the top 1 or 2 hot paths accounting for most latency or payload bytes.
3. Check for waterfall fetches that can run in parallel (`Promise.all`), missing HTTP cache headers, or unindexed loops.
4. Avoid micro-optimizations that hurt readability for negligible gain.
5. Re-measure after the fix and report exact before/after numbers.

## Output Format
- **Measured baseline**
- **Top bottlenecks** (file and mechanism)
- **Targeted optimizations**
- **Before vs. after verification**
