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
# Project Skills

## Language & Runtime
- Go 1.22, modules-based layout

## Patterns
- Repository pattern for DB access (internal/repo/)
- Middleware chaining via net/http Handler wrapping
- Errors wrapped with fmt.Errorf("%w", err)

## Conventions
- All handlers return (http.HandlerFunc, error)
- Config via os.Getenv — never hardcoded
```

**`agent.md`**
```markdown
# Project: myapi

## What This Is
REST API for task management — Go + PostgreSQL.

## Current Goals
- Complete JWT auth layer
- Add CRUD endpoints for /tasks

## Recent Progress
- [a3f1c2e] Added JWT middleware wiring in main.go
- [b72dd1a] Implemented user repository with pgx

## Likely Next Steps
- Wire JWT to protected routes
- Integration tests for /tasks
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