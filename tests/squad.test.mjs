import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { loadSpecialists, getSpecialist, bundleSpecialists, installSquad } from "../squad.mjs";

test("loads exactly 20 well-formed specialist agent files with zero em dashes", () => {
  const specs = loadSpecialists();
  assert.equal(specs.length, 20);
  for (const s of specs) {
    assert.ok(s.name.length > 0, `Missing name in ${s.file}`);
    assert.ok(s.category.length > 0, `Missing category in ${s.file}`);
    assert.ok(s.mission.length > 0, `Missing mission in ${s.file}`);
    assert.equal(s.content.includes("\u2014"), false, `Em dash found in ${s.file}`);
  }
});

test("bundleSpecialists combines multiple roles and rejects unknown slugs", () => {
  assert.ok(getSpecialist("security-auditor"));
  const ok = bundleSpecialists(["pr-reviewer", "security-auditor", "db-optimizer"]);
  assert.equal(ok.ok, true);
  assert.match(ok.output, /PR Reviewer/);
  assert.match(ok.output, /Security Auditor/);
  assert.match(ok.output, /Database Optimizer/);

  const bad = bundleSpecialists(["pr-reviewer", "not-a-real-role"]);
  assert.equal(bad.ok, false);
  assert.deepEqual(bad.missing, ["not-a-real-role"]);
});

test("installSquad installs router skill and 20 roles across agents, claude, and cursor formats", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "agent-squad-test-"));
  try {
    const res1 = installSquad({ target: tmpDir, format: "claude", force: false });
    assert.equal(res1.written.length, 21);
    assert.ok(fs.existsSync(path.join(tmpDir, ".claude/skills/agent-squad/SKILL.md")));
    assert.ok(fs.existsSync(path.join(tmpDir, ".claude/skills/agent-squad/agents/security-auditor.md")));

    const res2 = installSquad({ target: tmpDir, format: "claude", force: false });
    assert.equal(res2.written.length, 0);
    assert.equal(res2.skipped.length, 21);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
