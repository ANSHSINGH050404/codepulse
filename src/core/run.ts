import fs from "fs";
import path from "path";
import type { Provider } from "../types.js";
import { createProvider } from "../providers/factory.js";
import { collectCommitContext } from "../core/GitCollector.js";
import { log } from "../utils/Logger.js";

export interface RunOptions {
  provider: Provider;
  apiKey?: string;
  projectRoot?: string;
}

export async function run(opts: RunOptions): Promise<void> {
  const projectRoot = opts.projectRoot ?? process.cwd();

  log.info(`Provider: ${opts.provider}`);
  log.info("Collecting git context...");

  const ctx = collectCommitContext(projectRoot);

  if (!ctx.hash) {
    throw new Error("No commits found. Make at least one commit first.");
  }

  log.dim(`  commit ${ctx.hash} — ${ctx.message.split("\n")[0]}`);
  log.info("Generating docs with AI...");

  const provider = createProvider(opts.provider, opts.apiKey);
  const docs = await provider.generate(ctx);

  const skillPath = path.join(projectRoot, "skill.md");
  const agentPath = path.join(projectRoot, "agent.md");

  fs.writeFileSync(skillPath, docs.skill_md, "utf8");
  fs.writeFileSync(agentPath, docs.agent_md, "utf8");

  log.success("skill.md updated");
  log.success("agent.md updated");
}
