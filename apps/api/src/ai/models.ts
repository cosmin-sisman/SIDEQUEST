import { createAnthropic } from '@ai-sdk/anthropic';
import { createGoogle } from '@ai-sdk/google';
import { createOpenAI } from '@ai-sdk/openai';
import { createProviderRegistry, type LanguageModel } from 'ai';
import type { Env } from '../env';

/** `provider:model`, such as `google:gemini-3.8-flash`. */
export type ModelId = `${string}:${string}`;

/** Where the router finds a model: only the providers that have a key are in it. */
export type ModelSource = {
  has(provider: string): boolean;
  model(id: ModelId): LanguageModel;
};

/** The providers whose key is set in env. Keys come only from env (the owner sets them on the host). */
export function modelsFromEnv(env: Partial<Pick<Env, 'GOOGLE_GENERATIVE_AI_API_KEY' | 'OPENAI_API_KEY' | 'ANTHROPIC_API_KEY'>>): ModelSource {
  const providers = {
    ...(env.GOOGLE_GENERATIVE_AI_API_KEY ? { google: createGoogle({ apiKey: env.GOOGLE_GENERATIVE_AI_API_KEY }) } : {}),
    ...(env.OPENAI_API_KEY ? { openai: createOpenAI({ apiKey: env.OPENAI_API_KEY }) } : {}),
    ...(env.ANTHROPIC_API_KEY ? { anthropic: createAnthropic({ apiKey: env.ANTHROPIC_API_KEY }) } : {}),
  };
  const registry = createProviderRegistry(providers);
  return {
    has: (provider) => provider in providers,
    model: (id) => registry.languageModel(id as Parameters<typeof registry.languageModel>[0]),
  };
}
