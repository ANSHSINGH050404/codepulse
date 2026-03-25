import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { log } from "../utils/Logger.js";
import type { Provider } from "../types.js";

function isGitRepo(dir: string): boolean {
  return fs.existsSync(path.join(dir, ".git"));
}

function makeExecutable(filePath: string): void {
  try {
    execSync(`chmod +x "${filePath}"`);
  } catch {}
}

export function install(
  provider: Provider,
  projectRoot: string = process.cwd(),
): void {
  if (!isGitRepo(projectRoot)) {
    throw new Error("Not a git repository. Run `git init` first.");
  }

  const hooksDir = path.join(projectRoot, ".git", "hooks");
  const hookPath = path.join(hooksDir, "post-commit");

  if (!fs.existsSync(hooksDir)) fs.mkdirSync(hooksDir, { recursive: true });

  // The hook just calls `codepulse run` with the chosen provider
  const hookSnippet = `
# ── codepulse ──────────────────────────────────────────
if command -v codepulse &> /dev/null; then
  codepulse run --provider ${provider} &
else
  npx codepulse run --provider ${provider} &
fi
# ───────────────────────────────────────────────────────
`;

  if (fs.existsSync(hookPath)) {
    const existing = fs.readFileSync(hookPath, "utf8");
    if (existing.includes("codepulse")) {
      log.warn(
        "post-commit hook already contains codepulse — updating provider...",
      );
      // Replace existing provider line
      const updated = existing.replace(
        /codepulse run --provider \w+/g,
        `codepulse run --provider ${provider}`,
      );
      fs.writeFileSync(hookPath, updated);
    } else {
      fs.appendFileSync(hookPath, hookSnippet);
      log.success("Appended codepulse to existing post-commit hook");
    }
  } else {
    const hookContent = `#!/bin/sh\n${hookSnippet}`;
    fs.writeFileSync(hookPath, hookContent);
    log.success("Created .git/hooks/post-commit");
  }

  makeExecutable(hookPath);

  log.blank();
  log.bold("  codepulse installed successfully!");
  log.blank();
  log.dim(`  Provider : ${provider}`);
  log.dim(`  Trigger  : every git commit`);
  log.dim(`  Outputs  : skill.md, agent.md`);
  log.blank();
}
