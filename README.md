# codepulse

Auto-maintains `skill.md` and `agent.md` in your project after every git commit — powered by your choice of **Claude**, **Gemini**, or **GPT-4o**.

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
1. Grab the diff, commit message, and project structure
2. Send it to your chosen AI provider
3. Write/update two files in your project root:

| File | Tracks |
|------|--------|
| `skill.md` | Code patterns, idioms, architecture decisions — *how we do things here* |
| `agent.md` | Project purpose, current goals, recent progress, likely next steps |

These files compound over time. After 20 commits they're a precise living map of your codebase — point opencode (or any AI) at them for instant context.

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

**`skill.md`**
```markdown
# Developer Growth Log

## 🛠️ Skills Catalog
### Backend
- **Node.js/Bun**: Proficiency with high-performance TS runtimes.
- **REST APIs**: Designing scalable endpoints using modular routing.

### Frontend
- **Vanilla CSS**: Building custom UIs without frameworks (Modern design).

## 🧠 Concepts Learned
- **Git Hooks**: Integrated `post-commit` automation into the dev lifecycle.
- **ESM Modules**: Handling `.js` vs `.ts` resolution in Node/Bun.

## ⚠️ Weak Areas
- **TypeScript Config**: Struggled with `moduleResolution` settings in `tsconfig.json`.
- **Async Error Handling**: Noticed some missing `try/catch` in provider implementation.
```

**`agent.md`**
```markdown
# Agent Evolution & Insights

## 🔄 Agent Log
- **v1.1**: Now tracking specific dev weaknesses and patterns.
- **v1.0**: Initial integration with Git and multiple AI providers.

## 🕵️ Work Insights
- **Patterns**: You tend to build the core logic first and move quickly, occasionally omitting error handling in utility functions.
- **Focus**: High emphasis on clean, readable code and rich aesthetics.

## 💡 Practice Improvements
- **Decision Making**: Consider adding unit tests for the AI provider parsers to ensure reliability as they evolve.
- **Refactoring**: The provider factory could use a more dynamic discovery pattern to support new models easily.
```

---

## Development

```bash
git clone https://github.com/yourname/codepulse
cd codepulse
bun install
bun run dev install --provider anthropic   # local dev
bun run build                              # compile to dist/
```

---

## License

MIT