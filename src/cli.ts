#!/usr/bin/env node
import { banner, log } from "./utils/Logger.js";
import { run } from "./core/run.js";
import { install } from "./core/install.js";
import type { Provider } from "./types.js";

const VALID_PROVIDERS: Provider[] = ["anthropic", "gemini", "openai"];

const PROVIDER_ENV: Record<Provider, string> = {
  anthropic: "ANTHROPIC_API_KEY",
  gemini:    "GOOGLE_API_KEY",
  openai:    "OPENAI_API_KEY",
};

// ── arg parser ────────────────────────────────────────────────────────────────

interface Args {
  command: string;
  provider: Provider;
  apiKey?: string;
  help: boolean;
}

function parseArgs(argv: string[]): Args {
  const args = argv.slice(2);
  const command = args[0] ?? "help";

  let provider: Provider = "anthropic";
  let apiKey: string | undefined;
  let help = false;

  for (let i = 1; i < args.length; i++) {
    const arg = args[i];

    if (arg === "--help" || arg === "-h") {
      help = true;
    } else if (arg === "--provider" || arg === "-p") {
      const val = args[++i];
      if (!val || !VALID_PROVIDERS.includes(val as Provider)) {
        console.error(`✗ Invalid provider "${val}". Valid: ${VALID_PROVIDERS.join(", ")}`);
        process.exit(1);
      }
      provider = val as Provider;
    } else if (arg === "--api-key" || arg === "-k") {
      apiKey = args[++i];
    }
  }

  return { command, provider, apiKey, help };
}

// ── help text ─────────────────────────────────────────────────────────────────

function printHelp(): void {
  banner();
  console.log(`Usage:
  codepulse <command> [options]

Commands:
  install     Wire the post-commit git hook into the current project
  run         Manually analyze the latest commit and update docs
  help        Show this help message

Options:
  --provider, -p   AI provider to use (default: anthropic)
                   Choices: anthropic | gemini | openai
  --api-key,  -k   API key (falls back to env variable)
  --help,     -h   Show this message

Environment variables:
  ANTHROPIC_API_KEY     for --provider anthropic
  GOOGLE_API_KEY        for --provider gemini
  OPENAI_API_KEY        for --provider openai

  CODEPULSE_ANTHROPIC_MODEL   override model (default: claude-sonnet-4-20250514)
  CODEPULSE_GEMINI_MODEL      override model (default: gemini-2.0-flash)
  CODEPULSE_OPENAI_MODEL      override model (default: gpt-4o)

Examples:
  codepulse install --provider anthropic
  codepulse install --provider gemini
  codepulse run --provider openai
  codepulse run --provider anthropic --api-key sk-ant-...
`);
}

// ── main ──────────────────────────────────────────────────────────────────────

async function main(): Promise<void> {
  const { command, provider, apiKey, help } = parseArgs(process.argv);

  if (help || command === "help") {
    printHelp();
    process.exit(0);
  }

  // Validate API key availability early (before install writes the hook)
  if (command === "install") {
    const envKey = process.env[PROVIDER_ENV[provider]];
    if (!apiKey && !envKey) {
      log.warn(
        `No API key found for "${provider}". ` +
        `Set ${PROVIDER_ENV[provider]} before running commits.`
      );
    }
  }

  switch (command) {
    case "install": {
      banner();
      log.info(`Installing codepulse with provider: ${provider}`);
      install(provider, process.cwd());
      log.blank();
      log.dim("  Tip: commit something to trigger the agent for the first time.");
      log.blank();
      break;
    }

    case "run": {
      log.blank();
      log.bold("  codepulse — analyzing latest commit");
      log.blank();

      try {
        await run({ provider, apiKey });
        log.blank();
        log.dim("  Done. skill.md and agent.md are up to date.");
        log.blank();
      } catch (err) {
        log.error((err as Error).message);
        process.exit(1);
      }
      break;
    }

    default: {
      log.error(`Unknown command: "${command}". Run \`codepulse help\` for usage.`);
      process.exit(1);
    }
  }
}

main();