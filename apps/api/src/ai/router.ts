import { generateText } from 'ai';
import type { ModelId, ModelSource } from './models';

/** One row of a function's routing table: which model, how hard it thinks, how long it may write. */
export type AiRoute = {
  model: ModelId;
  reasoning: 'none' | 'minimal' | 'low' | 'medium' | 'high';
  maxOutputTokens: number;
};

/** An AI function: its routing table (tried in order), its system prompt, and a stub for when no model answers. */
export type AiFunction<I> = {
  name: string;
  routes: readonly AiRoute[];
  system: string;
  prompt: (input: I) => string;
  /** A model's text is used only if this accepts it (for example, every number in it is a real one). */
  accept: (text: string, input: I) => boolean;
  /** The answer without a model: no key is set, or every route failed or was refused. */
  stub: (input: I) => string;
};

export type AiResult = { text: string; model: ModelId | 'stub' };

type Log = (message: string) => void;

/**
 * Runs `fn` over its routing table: the first configured model whose text is accepted wins; a
 * failure or a refused text moves on to the next row; after the last row, the stub answers.
 */
export async function runAi<I>(models: ModelSource, fn: AiFunction<I>, input: I, log: Log = () => {}): Promise<AiResult> {
  const prompt = fn.prompt(input);
  for (const route of fn.routes) {
    const provider = route.model.split(':')[0]!;
    if (!models.has(provider)) continue;
    try {
      const { text } = await generateText({
        model: models.model(route.model),
        system: fn.system,
        prompt,
        reasoning: route.reasoning,
        maxOutputTokens: route.maxOutputTokens,
        maxRetries: 0,
        timeout: 15_000,
      });
      const trimmed = text.trim();
      if (trimmed && fn.accept(trimmed, input)) return { text: trimmed, model: route.model };
      log(`${fn.name}: ${route.model} answered, but its text was refused`);
    } catch (error) {
      log(`${fn.name}: ${route.model} failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  return { text: fn.stub(input), model: 'stub' };
}
