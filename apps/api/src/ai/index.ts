import type { BrandStats } from '@sidequest/contracts';
import { brandSummary, type BrandSummaryInput } from './functions';
import type { ModelSource } from './models';
import { runAi, type AiFunction, type AiResult } from './router';

export { modelsFromEnv, type ModelSource } from './models';

/** Distinct prompts kept: a panel that refreshes every few seconds asks again only when its numbers change. */
const CACHE_SIZE = 100;

/** The API's AI functions. Each answer is cached by its prompt, and a prompt in flight is asked once. */
export class Ai {
  private readonly cache = new Map<string, Promise<AiResult>>();

  constructor(
    private readonly models: ModelSource,
    private readonly log: (message: string) => void = () => {},
  ) {}

  /** BrandStats.aiSummary: model text that passed the number guard, or the stub's, which only uses the facts. */
  async brandSummary(stats: BrandSummaryInput): Promise<NonNullable<BrandStats['aiSummary']>> {
    const { funnel, perHour, segments } = stats;
    const { text } = await this.run(brandSummary, { funnel, perHour, segments });
    return { text, numbersVerified: true };
  }

  private run<I>(fn: AiFunction<I>, input: I): Promise<AiResult> {
    const key = `${fn.name}\n${fn.prompt(input)}`;
    let answer = this.cache.get(key);
    if (!answer) {
      answer = runAi(this.models, fn, input, this.log);
      this.cache.set(key, answer);
      if (this.cache.size > CACHE_SIZE) this.cache.delete(this.cache.keys().next().value!);
    }
    return answer;
  }
}
