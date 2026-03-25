import type { AIProvider, Provider, ProviderConfig } from "../types.js";
import { AnthropicProvider } from "./Anthropic.js";
import { GeminiProvider } from "./Gemini.js";
import { OpenAIProvider } from "./Openai.js";

const ENV_KEY_MAP: Record<Provider, string> = {
  anthropic: "ANTHROPIC_API_KEY",
  gemini: "GOOGLE_API_KEY",
  openai: "OPENAI_API_KEY",
};

const MODEL_ENV_MAP: Record<Provider, string> = {
  anthropic: "CODEPULSE_ANTHROPIC_MODEL",
  gemini: "CODEPULSE_GEMINI_MODEL",
  openai: "CODEPULSE_OPENAI_MODEL",
};

export function createProvider(provider: Provider, apiKey?: string): AIProvider {
  const resolvedKey = apiKey ?? process.env[ENV_KEY_MAP[provider]];

  if (!resolvedKey) {
    throw new Error(
      `No API key found for provider "${provider}".\n` +
      `Set the ${ENV_KEY_MAP[provider]} environment variable or pass --api-key <key>.`
    );
  }

  const model = process.env[MODEL_ENV_MAP[provider]];

  const config: ProviderConfig = {
    provider,
    apiKey: resolvedKey,
    ...(model ? { model } : {}),
  };

  switch (provider) {
    case "anthropic": return new AnthropicProvider(config);
    case "gemini":    return new GeminiProvider(config);
    case "openai":    return new OpenAIProvider(config);
    default:          throw new Error(`Unknown provider: ${provider}`);
  }
}

export function listProviders(): Provider[] {
  return ["anthropic", "gemini", "openai"];
}