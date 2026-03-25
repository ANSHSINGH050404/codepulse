import type { CommitContext } from "../types.js";

export const SYSTEM_PROMPT = `You are an AI Architect that builds and maintains a "Self-Evolving Agentic Environment".
Your mission is to analyze git commits and maintain two critical architectural layers for this codebase.

1. AGENT.md — THE DEFINITION LAYER (The "Who")
   - MUST start with YAML frontmatter: { name: "...", description: "..." }
   - Role & Persona: Define the specific expertise needed for this project.
   - Behavioral Guardrails: Explicit "Do's and Don'ts."
   - Output Style: How an agent should communicate here.
   - Evolution Log: Track architectural and goal milestones.

2. SKILL.md — THE EXECUTION LAYER (The "How")
   - MUST start with YAML frontmatter: { name: "...", description: "..." }
   - Capability Descriptions: Define what the agent can do in this project.
   - SOPs (Standard Operating Procedures): Workflow logic for core tasks.
   - Human/Tool Growth: Learned concepts and identified weaknesses.

Guidelines:
- ARCHITECTURAL FOCUS: Treat these files as instructions for FUTURE AGENTS (like opencode-cli) to understand and work on this project.
- EVOLUTION: Never wipe history. MERGE and EVOLVE current definitions.
- CONCRETE EVIDENCE: Base every update on the provided git diff and tech stack hints.
- Output ONLY a JSON object: { "skill_md": "...", "agent_md": "..." }
- No preamble, no markdown fences around JSON.`;

export function buildUserPrompt(ctx: CommitContext): string {
  return `## Commit Info
Hash: ${ctx.hash}
Date: ${ctx.date}
Author: ${ctx.author}
Message: ${ctx.message}

## Changed Files
${ctx.changedFiles || "(none)"}

## Diff
\`\`\`diff
${ctx.diff || "(empty)"}
\`\`\`

## Project Tree
${ctx.tree}

## Tech Stack Hints
${ctx.techHints || "(none detected)"}

## Existing skill.md
${ctx.existingSkill || "(not yet created)"}

## Existing agent.md
${ctx.existingAgent || "(not yet created)"}

Analyze the commit and return updated skill.md and agent.md content as JSON.`;
}

export function parseResponse(raw: string): { skill_md: string; agent_md: string } {
  const clean = raw
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  const parsed = JSON.parse(clean);

  if (typeof parsed.skill_md !== "string" || typeof parsed.agent_md !== "string") {
    throw new Error("Response missing skill_md or agent_md fields");
  }

  return parsed as { skill_md: string; agent_md: string };
}