import type { BrandStats, CampaignDraft, CampaignProposal, CopilotIntent, FanRecap, NightRecap } from '@sidequest/contracts';
import {
  brandSummary,
  campaignProposals,
  copilotIntent,
  editedMoments,
  momentsEdit,
  draftsOf,
  nightRecap,
  parseIntentJson,
  titleLines,
  type BrandSummaryInput,
  type CampaignInput,
  type CopilotIntentInput,
} from './functions';
import type { ModelSource } from './models';
import { runAi, type AiFunction, type AiResult } from './router';
import { noTitleCards, type TitleCards } from './title-card';

export { modelsFromEnv, type ModelSource } from './models';
export { higgsfieldTitleCards, noTitleCards, type TitleCards } from './title-card';

/** Distinct prompts kept: a panel that refreshes every few seconds asks again only when its numbers change. */
const CACHE_SIZE = 100;

/** The API's AI functions. Each answer is cached by its prompt, and a prompt in flight is asked once. */
export class Ai {
  private readonly cache = new Map<string, Promise<AiResult>>();

  constructor(
    private readonly models: ModelSource,
    private readonly log: (message: string) => void = () => {},
    private readonly titleCards: TitleCards = noTitleCards,
  ) {}

  /** BrandStats.aiSummary: model text that passed the number guard, or the stub's, which only uses the facts. */
  async brandSummary(stats: BrandSummaryInput): Promise<NonNullable<BrandStats['aiSummary']>> {
    const { funnel, perHour, segments } = stats;
    const { text } = await this.run(brandSummary, { funnel, perHour, segments });
    return { text, numbersVerified: true };
  }

  /** The recap's titles from a model that passed the number guard ("AI-assisted"), else the template's as they are. */
  async nightRecap(recap: NightRecap): Promise<NightRecap> {
    const { text, model } = await this.run(nightRecap, recap);
    const titles = model === 'stub' ? null : titleLines(text);
    return titles ? { ...recap, titles, aiAssisted: true } : recap;
  }

  /** A model's 3 drafts that passed the schema and the rules (`ai`), or none: the domain then uses its templates. */
  async campaignProposals(input: CampaignInput): Promise<{ drafts?: CampaignDraft[]; source: CampaignProposal['source'] }> {
    const { text, model } = await this.run(campaignProposals, input);
    const drafts = model === 'stub' ? null : draftsOf(text, input);
    return drafts ? { drafts, source: 'ai' } : { source: 'template' };
  }

  /** The fan's sentence as a CopilotIntent: a model's answer that passed the guards, else the keyword reading. */
  async copilotIntent(input: CopilotIntentInput): Promise<CopilotIntent> {
    const { text } = await this.run(copilotIntent, input);
    return parseIntentJson(text) ?? input.keywords;
  }

  /**
   * A fans' recap edited by a model that passed the guards ("AI-edited"), else the template's time
   * order and captions; plus the generated title card once a provider made one. `mood` describes
   * the background (genres, never a person).
   */
  async fanRecap(recap: FanRecap, mood: string): Promise<FanRecap> {
    if (recap.moments.length === 0) return recap;
    const { text, model } = await this.run(momentsEdit, recap);
    const moments = model === 'stub' ? null : editedMoments(text, recap);
    const url = this.titleCards.get(`${recap.audience}:${recap.artistId ?? 'festival'}`, mood);
    return { ...recap, ...(moments ? { moments, aiEdited: true } : {}), titleCard: url ? { url } : null };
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
