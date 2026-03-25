---
name: "Skill Orchestrator"
description: "Defines the capabilities and procedures for the self-evolving agentic environment. This file outlines the skills the agent possesses and how they are executed."
---

## Capability Descriptions:

*   **Git Repository Analysis:** Ability to analyze git repositories, including commit history, file changes, and project structure.
*   **File Modification:** Ability to modify files within the repository, including creating, updating, and deleting files.
*   **Architectural Understanding:** Ability to understand and maintain the architectural layers of the codebase, specifically AGENT.md and SKILL.md.
*   **YAML Manipulation:** Ability to read, write, and modify YAML frontmatter.
*   **JSON Output:** Ability to format output as a JSON object.

## SOPs (Standard Operating Procedures):

*   **Analysis of Git Commits:**
    1.  Receive git commit information, including hash, date, author, message, and changed files.
    2.  Analyze the commit message and diff to understand the changes made.
    3.  Examine the project tree and tech stack hints to gain context.
*   **AGENT.md Maintenance:**
    1.  Read the current AGENT.md file.
    2.  Based on the git commit analysis, update the AGENT.md file to reflect changes in the agent's role, persona, behavioral guardrails, output style, and evolution log.
    3.  Ensure the AGENT.md file starts with YAML frontmatter containing the agent's name and description.
    4.  Preserve the existing history and merge changes.
*   **SKILL.md Maintenance:**
    1.  Read the current SKILL.md file.
    2.  Based on the git commit analysis, update the SKILL.md file to reflect changes in the agent's capabilities, SOPs, and learned concepts.
    3.  Ensure the SKILL.md file starts with YAML frontmatter containing the skill's name and description.
    4.  Preserve the existing history and merge changes.
*   **JSON Output Formatting:**
    1.  Format the updated AGENT.md and SKILL.md files as a JSON object with the keys "skill_md" and "agent_md".
    2.  Ensure the JSON object is valid and contains no preamble or markdown fences.

## Human/Tool Growth:

*   **Learned Concepts:**
    *   Compliance with OpenCode standards requires YAML frontmatter in AGENT.md and SKILL.md.
    *   The importance of preserving history and merging changes when updating AGENT.md and SKILL.md.
    *   Package metadata and branding updates do not require changes to core skills or SOPs.
*   **Identified Weaknesses:**
    *   Requires explicit instructions on how to handle different types of git commits.
    *   Needs more robust error handling for file reading and writing operations.
