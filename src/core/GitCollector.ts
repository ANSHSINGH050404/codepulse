import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import type { CommitContext } from "../types.js";

const MAX_DIFF_CHARS = 14_000;

function run(cmd: string): string {
  try {
    return execSync(cmd, { encoding: "utf8" }).trim();
  } catch {
    return "";
  }
}

function readOrEmpty(filePath: string): string {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
}

function buildTechHints(root: string): string {
  const lines: string[] = [];

  const pkg = readOrEmpty(path.join(root, "package.json"));
  if (pkg) {
    try {
      const parsed = JSON.parse(pkg);
      const deps = {
        ...parsed.dependencies,
        ...parsed.devDependencies,
      };
      const names = Object.keys(deps).slice(0, 20).join(", ");
      lines.push(`Node/package.json — deps: ${names}`);
    } catch {
      lines.push("package.json present (parse failed)");
    }
  }

  const goMod = readOrEmpty(path.join(root, "go.mod"));
  if (goMod) lines.push(goMod.slice(0, 400));

  const cargoToml = readOrEmpty(path.join(root, "Cargo.toml"));
  if (cargoToml) lines.push(cargoToml.slice(0, 400));

  const pyproject = readOrEmpty(path.join(root, "pyproject.toml"));
  if (pyproject) lines.push(pyproject.slice(0, 400));

  return lines.join("\n\n") || "(none detected)";
}

export function collectCommitContext(projectRoot: string): CommitContext {
  const hash    = run("git log -1 --pretty=%h");
  const date    = run("git log -1 --pretty=%ci");
  const author  = run("git log -1 --pretty=%an");
  const message = run("git log -1 --pretty=%B");

  const changedFiles = run("git diff-tree --no-commit-id -r --name-status HEAD");

  let diff = run(
    "git diff HEAD~1 HEAD -- . " +
    "':(exclude)*.lock' " +
    "':(exclude)package-lock.json' " +
    "':(exclude)node_modules'"
  );
  if (diff.length > MAX_DIFF_CHARS) {
    diff = diff.slice(0, MAX_DIFF_CHARS) + "\n\n[... diff truncated ...]";
  }

  // List tracked files, up to a reasonable limit, excluding some extensions
  const tree = run(
    "git ls-files " +
    "':(exclude)*.ico' ':(exclude)*.png' ':(exclude)*.jpg' ':(exclude)*.svg' ':(exclude)*.woff*' " +
    "| head -n 80"
  );

  const skillFile = path.join(projectRoot, "skill.md");
  const agentFile = path.join(projectRoot, "agent.md");

  return {
    hash,
    date,
    author,
    message,
    changedFiles,
    diff,
    tree,
    techHints: buildTechHints(projectRoot),
    existingSkill: readOrEmpty(skillFile),
    existingAgent: readOrEmpty(agentFile),
  };
}