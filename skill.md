# Skill Definitions (Execution Layer)

This document outlines the skills and capabilities required for this project, defining *how* tasks are executed.

## Core Capabilities

- **Definition Layer Maintenance:** The ability to read, understand, and update the `agent.md` file, which defines the agent's persona, guardrails, and output style.
  - SOP: Analyze git commits, identify changes relevant to the agent's definition, and update `agent.md` accordingly. Maintain an evolution log.
  - Parameters: Git commit message, diff, file tree, tech stack hints, existing `agent.md` content.
  - Schema: Updates to `agent.md` content in Markdown format.

- **Execution Layer Maintenance:** The ability to read, understand, and update the `skill.md` file, which defines the project's skills, SOPs, and parameters.
  - SOP: Analyze git commits, identify changes relevant to the project's execution, and update `skill.md` accordingly. Track growth and weaknesses.
  - Parameters: Git commit message, diff, file tree, tech stack hints, existing `skill.md` content.
  - Schema: Updates to `skill.md` content in Markdown format.

- **Git Context Collection:** The ability to gather and interpret information from Git commits, diffs, file trees, and tech stack hints.
  - SOP: Use Git commands or libraries to extract commit messages, diffs, and file trees. Analyze `package.json` or similar files to identify tech stack.
  - Parameters: Git repository path, commit hash.
  - Schema: Git commit message (string), diff (string), file tree (list of file paths), tech stack hints (list of strings).

## Standard Operating Procedures (SOPs)

*(To be populated with detailed step-by-step instructions for core tasks)*

## Parameters & Schema

*(To be populated with detailed interface definitions for features)*

## Growth & Weaknesses

- **Strengths:**
  - Backend development (Node.js, Bun)
  - AI architecture and agentic systems
  - Git context analysis

- **Weaknesses:**
  - *(To be populated with areas for improvement)*

## Error Handling

*(To be populated with strategies for handling failures and exceptions)*