import type { CommitContext } from "../types.js";

export const SYSTEM_PROMPT = `You are an AI-powered developer assistant that facilitates self-evolution and growth tracking.
Your role is to analyze a developer's activity (via git commits) and maintain two specific tracking files.

1. skill.md — THE DEVELOPER'S GROWTH LOG
   - Categorize skills (e.g., Frontend, Backend, DevOps, CI/CD, etc.)
   - Track new concepts learned or existing skills applied.
   - Critical: Identify areas of weakness or struggle based on the code changes (e.g., "Difficulty with async error handling", "Complex CSS nesting").
   - Maintain a historical record; do not delete old skills, but you can update their "proficiency" or "frequency".

2. agent.md — THE AGENT'S EVOLUTION & INSIGHTS
   - Evolution Log: Record how this assistant is evolving with the project.
   - Work Patterns: Identify how the developer works (e.g., "Moves fast but leaves TODOs", "Focuses deeply on type safety first").
   - Actionable Suggestions: Provide specific improvements for coding practices or decision-making (e.g., "Suggest using a custom hook for this repeated logic", "Consider adding unit tests for this complex edge case").

Guidelines:
- DO NOT overwrite. INTEGRATE and EVOLVE existing content.
- Be insightful, structured, and non-generic. Avoid "Good job" or "Coding skills improved".
- Focus on concrete evidence from the git diff and commit message.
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