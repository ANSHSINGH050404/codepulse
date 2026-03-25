import type { AIProvider, CommitContext, GeneratedDocs, ProviderConfig } from "../types.ts";
import { SYSTEM_PROMPT, buildUserPrompt, parseResponse } from "../core/prompt.js";

const DEFAULT_MODEL = "gemini-2.0-flash";

export class GeminiProvider implements AIProvider {
  readonly name = "gemini" as const;
  private config: ProviderConfig;

  constructor(config: ProviderConfig) {
    this.config = config;
  }

  async generate(ctx: CommitContext): Promise<GeneratedDocs> {
    const model = this.config.model ?? DEFAULT_MODEL;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${this.config.apiKey}`;

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: SYSTEM_PROMPT }],
        },
        contents: [
          {
            role: "user",
            parts: [{ text: buildUserPrompt(ctx) }],
          },
        ],
        generationConfig: {
          maxOutputTokens: 4096,
          temperature: 0.2,
        },
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      throw new Error(`Gemini API error ${res.status}: ${err}`);
    }

    const data = await res.json() as {
      candidates: Array<{
        content: { parts: Array<{ text?: string }> };
      }>;
    };

    const raw = data.candidates[0]?.content.parts
      .map((p) => p.text ?? "")
      .join("") ?? "";

    return parseResponse(raw);
  }
}