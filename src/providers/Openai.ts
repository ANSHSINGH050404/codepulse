import type { AIProvider, CommitContext, GeneratedDocs, ProviderConfig } from "../types.ts";
import { SYSTEM_PROMPT, buildUserPrompt, parseResponse } from "../core/prompt.js";

const DEFAULT_MODEL = "gpt-4o";

export class OpenAIProvider implements AIProvider {
  readonly name = "openai" as const;
  private config: ProviderConfig;

  constructor(config: ProviderConfig) {
    this.config = config;
  }

  async generate(ctx: CommitContext): Promise<GeneratedDocs> {
    const model = this.config.model ?? DEFAULT_MODEL;

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.config.apiKey}`,
      },
      body: JSON.stringify({
        model,
        max_tokens: 4096,
        temperature: 0.2,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: buildUserPrompt(ctx) },
        ],
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      throw new Error(`OpenAI API error ${res.status}: ${err}`);
    }

    const data = await res.json() as {
      choices: Array<{ message: { content: string } }>;
    };

    const raw = data.choices[0]?.message.content ?? "";
    return parseResponse(raw);
  }
}