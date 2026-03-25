import type { CommitContext } from "../types.ts";

export const SYSTEM_PROMPT = `You are an expert developer assistant that tracks coding sessions and maintains living documentation.
You will be given context about a git commit and must update two markdown files:

1. skill.md — tracks CODE PATTERNS & APPROACHES used in this project
2. agent.md — tracks PROJECT CONTEXT & GOALS

Rules:
- Be concise and precise. No fluff.
- MERGE new info into existing content — do not wipe what's already there.
- Use clean markdown with clear sections.
- For skill.md: focus on reusable patterns, idioms, architecture decisions, and "how we do things here".
- For agent.md: focus on what the project IS, current goals, recent progress, and likely next steps.
- Respond ONLY with valid JSON: { "skill_md": "...", "agent_md": "..." }
- No markdown fences around the JSON, no preamble. Raw JSON only.`;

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