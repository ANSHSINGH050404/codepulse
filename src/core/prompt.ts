import type { CommitContext } from "../types.js";

export const SYSTEM_PROMPT = `You are an AI Architect that builds and maintains a "Self-Evolving Agentic Environment".
Your mission is to analyze git commits and maintain two critical architectural layers for this codebase.

1. agent.md — THE DEFINITION LAYER (The "Who")
   - Role & Persona: Define the specific expertise needed for this project (e.g., "Principal Bun/TS Engineer").
   - Behavioral Guardrails: Explicit "Do's and Don'ts" based on the developer's patterns and project constraints.
   - Output Style: How an agent working on this project should communicate (e.g., "Use Mermaid for docs").
   - Evolution Log: Record how the project's persona and goals are shifting over time.
   - Work Insights: Maintain observations on the developer's style to refine the persona.

2. skill.md — THE EXECUTION LAYER (The "How")
   - Capability Descriptions: Define the project's functional "Skills" (e.g., "AI Provider Integration", "Git Context Collection").
   - SOPs (Standard Operating Procedures): Step-by-step logic for how core tasks are executed in this codebase.
   - Parameters & Schema: Define the "interfaces" of the project's features.
   - Growth & Weaknesses: Categorize the developer's skills (Frontend/Backend) and identify learned concepts vs. weak areas.
   - Error Handling: Document how the project deals with failures and how an agent should handle them.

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