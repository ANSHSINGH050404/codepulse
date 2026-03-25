# codepulse

Auto-maintains `SKILL.md` and `AGENT.md` in your project after every git commit — powered by your choice of **Claude**, **Gemini**, or **GPT-4o**.

```
◆ Provider: anthropic
◆ Collecting git context...
  commit a3f1c2e — feat: add JWT middleware
◆ Generating docs with AI...
✓ skill.md updated
✓ agent.md updated
```

---

## What it does

Every `git commit` triggers codepulse to:
1. Grab the diff, commit message, and project structure.
2. Send it to your chosen AI provider (Claude, Gemini, or GPT-4o).
3. Architect and refine two core layers of your agentic environment:

| Layer | File | Purpose |
|-------|------|---------|
| **Definition** | `agent.md` | The "Who" — Defines the project's persona, role, guardrails, and output style for future agents. |
| **Execution** | `skill.md` | The "How" — Defines capabilities, tool schemas, and SOPs for how the project functions. |

These files transform your codebase into an **Agentic AI environment**. Any agent (like `opencode-cli`) reading these files instantly understands not just the code, but the *intent*, *constraints*, and *procedures* of your project.

---

## Install

```bash
npm install -g codepulse
# or
bunx codepulse install --provider anthropic
```

### 1. Set your API key

```bash
# Pick ONE based on your provider:
export ANTHROPIC_API_KEY=sk-ant-...
export GOOGLE_API_KEY=AIza...
export OPENAI_API_KEY=sk-...
```

Add to your `~/.zshrc` or `~/.bashrc` to make it permanent.

### 2. Install the hook into your project

```bash
cd your-project/
codepulse install --provider anthropic   # or gemini / openai
```

### 3. Commit normally

```bash
git add .
git commit -m "feat: add rate limiting"
# codepulse runs in the background — skill.md and agent.md update silently
```

---

## Commands

```
codepulse install --provider <name>    Wire post-commit hook into current project
codepulse run     --provider <name>    Manually trigger on latest commit
codepulse help                         Show usage
```

### Flags

| Flag | Alias | Description |
|------|-------|-------------|
| `--provider` | `-p` | `anthropic` \| `gemini` \| `openai` (default: `anthropic`) |
| `--api-key`  | `-k` | Override API key (or use env variable) |
| `--help`     | `-h` | Show help |

---

## Providers & models

| Provider | Default model | Override via |
|----------|--------------|--------------|
| `anthropic` | `claude-sonnet-4-20250514` | `CODEPULSE_ANTHROPIC_MODEL` |
| `gemini`    | `gemini-2.0-flash`        | `CODEPULSE_GEMINI_MODEL`    |
| `openai`    | `gpt-4o`                  | `CODEPULSE_OPENAI_MODEL`    |

---

## Using the output with opencode

Reference `skill.md` and `agent.md` at the start of any session:

```
@skill.md @agent.md — add rate limiting middleware
```

Or add to your project's `AGENTS.md`:
```
Always read skill.md and agent.md at the start of each session.
```

---

## Example output

**`AGENT.md` (Definition Layer)**
```markdown
---
name: codepulse-agent
description: Principal AI Architect for the CodePulse Git automation environment.
---

# 🎭 Project Persona: Principal AI Architect

## 👤 Role
- Senior TypeScript/Bun Engineer specializing in Agentic Workflows.
- Expert in modular CLI design and Git-based automation.

## 🛡️ Guardrails
- **Strictly Use Bun**: Never suggest `node` specific binaries if Bun alternatives exist.
- **ESM Only**: All imports must include `.js` extensions.
- **Background Execution**: Always run CLI updates as non-blocking background processes.

## ✍️ Output Style
- Use concise, technical language.
- Provide mermaid diagrams for any logic over 5 steps.
```

**`SKILL.md` (Execution Layer)**
```markdown
---
name: codepulse-skills
description: Core capabilities and SOPs for the CodePulse project.
---

# 🛠️ Project Capabilities & SOPs

## ⚙️ Skill: Git Context Collection
### Description
Collects commit hash, message, diff, and tree structure to provide project state.
### SOP
1. Execute `git log` and `git diff`.
2. Filter out `.lock` and `node_modules`.
3. Truncate diffs over 14k characters.
4. Output structured `CommitContext` JSON.

## 📊 Developer Growth
- **Learned**: Deep understanding of Agentic AI Layers (Definition vs Execution).
- **Weakness**: Needs more focus on robust error handling for network-heavy providers.
```

---

## Development

```bash
git clone https://github.com/ANSHSINGH050404/codepulse
cd codepulse
bun install
bun run dev install --provider anthropic   # local dev
bun run build                              # compile to dist/
```

---

## License

MIT