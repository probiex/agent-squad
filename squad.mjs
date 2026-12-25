#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const agentsDir = path.join(__dirname, "agents");

export function loadSpecialists() {
  const files = fs
    .readdirSync(agentsDir)
    .filter((f) => f.endsWith(".md"))
    .sort();

  return files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(agentsDir, file), "utf8");
    const nameMatch = raw.match(/^#\s+(.+)$/m);
    const catMatch = raw.match(/^Category:\s+(.+)$/m);
    const goalMatch = raw.match(/^Mission:\s+(.+)$/m);
    return {
      slug,
      file,
      name: nameMatch ? nameMatch[1].trim() : slug,
      category: catMatch ? catMatch[1].trim() : "General",
      mission: goalMatch ? goalMatch[1].trim() : "",
      content: raw
    };
  });
}

export function getSpecialist(slug) {
  const clean = String(slug || "").trim().toLowerCase();
  return loadSpecialists().find((s) => s.slug === clean) || null;
}

export function bundleSpecialists(slugs) {
  const found = [];
  const missing = [];
  for (const slug of slugs) {
    const spec = getSpecialist(slug);
    if (spec) found.push(spec);
    else missing.push(slug);
  }
  if (missing.length > 0) {
    return { ok: false, missing, output: "" };
  }
  const sections = found.map((s) => s.content.trim());
  const header = [
    `# Combined Agent Squad Prompt (${found.map((s) => s.slug).join(" + ")})`,
    "",
    "Apply each specialist checklist below in order. Report exact files, real findings, and prioritized fixes.",
    ""
  ].join("\n");
  return {
    ok: true,
    missing: [],
    output: `${header}\n---\n\n${sections.join("\n\n---\n\n")}\n`
  };
}

export function installSquad({ target = process.cwd(), format = "agents", force = false } = {}) {
  const destRoot = path.resolve(target);
  const normalizedFormat = String(format || "agents").toLowerCase();
  const baseSubdir =
    normalizedFormat === "claude"
      ? ".claude/skills/agent-squad"
      : normalizedFormat === "cursor"
        ? ".cursor/rules/agent-squad"
        : ".agents/skills/agent-squad";

  const installDir = path.join(destRoot, baseSubdir);
  const report = { target: destRoot, format: normalizedFormat, installDir, written: [], skipped: [] };

  const copyFileSafe = (src, dest) => {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    if (fs.existsSync(dest) && !force) {
      report.skipped.push(dest);
      return;
    }
    fs.copyFileSync(src, dest);
    report.written.push(dest);
  };

  copyFileSafe(path.join(__dirname, "SKILL.md"), path.join(installDir, "SKILL.md"));
  for (const spec of loadSpecialists()) {
    copyFileSafe(path.join(agentsDir, spec.file), path.join(installDir, "agents", spec.file));
  }

  return report;
}

function parseFlags(args) {
  const flags = { target: process.cwd(), format: "agents", force: false };
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === "--force") flags.force = true;
    else if (args[i] === "--target" && args[i + 1]) {
      flags.target = args[i + 1];
      i += 1;
    } else if (args[i] === "--format" && args[i + 1]) {
      flags.format = args[i + 1];
      i += 1;
    }
  }
  return flags;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [cmd, ...rest] = process.argv.slice(2);

  if (!cmd || cmd === "help" || cmd === "--help" || cmd === "-h") {
    console.log([
      "Agent Squad CLI (20 Specialist Engineering Roles)",
      "",
      "Commands:",
      "  node squad.mjs list",
      "  node squad.mjs show <slug>",
      "  node squad.mjs bundle <slug1> <slug2> [...]",
      "  node squad.mjs install [--target <dir>] [--format agents|claude|cursor] [--force]"
    ].join("\n"));
    process.exit(0);
  }

  if (cmd === "list") {
    const specs = loadSpecialists();
    console.log(`Agent Squad (${specs.length} specialists)\n`);
    for (const s of specs) {
      console.log(`  ${s.slug.padEnd(20)} [${s.category}] ${s.mission}`);
    }
    process.exit(0);
  }

  if (cmd === "show") {
    const spec = getSpecialist(rest[0]);
    if (!spec) {
      console.error(`Unknown specialist: ${rest[0] || "(missing)"}. Run: node squad.mjs list`);
      process.exit(1);
    }
    console.log(spec.content);
    process.exit(0);
  }

  if (cmd === "bundle") {
    if (rest.length === 0) {
      console.error("Pass at least one specialist slug. Example: node squad.mjs bundle pr-reviewer security-auditor");
      process.exit(1);
    }
    const bundled = bundleSpecialists(rest);
    if (!bundled.ok) {
      console.error(`Unknown specialist(s): ${bundled.missing.join(", ")}`);
      process.exit(1);
    }
    console.log(bundled.output);
    process.exit(0);
  }

  if (cmd === "install") {
    const flags = parseFlags(rest);
    const result = installSquad(flags);
    console.log(`Installed Agent Squad (${result.format}) to ${result.installDir}`);
    console.log(`Written: ${result.written.length} files, Skipped existing: ${result.skipped.length}`);
    process.exit(0);
  }

  console.error(`Unknown command: ${cmd}. Run: node squad.mjs help`);
  process.exit(1);
}
