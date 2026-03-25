export type Provider = "anthropic" | "gemini" | "openai";

export interface ProviderConfig {
  provider: Provider;
  apiKey: string;
  model?: string;
}

export interface CommitContext {
  hash: string;
  date: string;
  author: string;
  message: string;
  changedFiles: string;
  diff: string;
  tree: string;
  techHints: string;
  existingSkill: string;
  existingAgent: string;
}

export interface GeneratedDocs {
  skill_md: string;
  agent_md: string;
}

export interface AIProvider {
  name: Provider;
  generate(ctx: CommitContext): Promise<GeneratedDocs>;
}