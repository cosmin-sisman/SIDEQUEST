import { z } from 'zod';
import { IdeaText } from './content';

// After the festival: things to do that follow from what the fan did. The domain gathers the facts and
// the ideas they could fit; the order comes from a small text model on the fan's phone.

/** One thing the festival knows about the fan, in the words they see, and what it means for the model. */
export const Signal = z.object({
  id: z.string(),
  /** The kinds an idea can be made for (`food`, `crew`, `mood:calm`). */
  kind: z.string(),
  text: z.string(),
  meaning: z.string(),
  /** How much it says about the fan, 0 to 1: a repeated or chosen thing says more than one tap. */
  weight: z.number().min(0).max(1),
});
export type Signal = z.infer<typeof Signal>;

export const IdeaAnswer = z.enum(['yes', 'no', 'done']);
export type IdeaAnswer = z.infer<typeof IdeaAnswer>;
export const IdeaView = IdeaText.extend({ answer: IdeaAnswer.nullable() });
export type IdeaView = z.infer<typeof IdeaView>;
/** GET /api/me/ideas. Ideas come in the order of the rules: the phone's model re-orders them. */
export const MyIdeas = z.object({ signals: z.array(Signal), ideas: z.array(IdeaView), /** The points for the first one done; `null` once they were given. */ points: z.number().int().nullable() });
export type MyIdeas = z.infer<typeof MyIdeas>;
/** POST /api/me/ideas/{ideaId}. `null` takes the answer back. */
export const AnswerIdeaRequest = z.object({ answer: IdeaAnswer.nullable() });
export type AnswerIdeaRequest = z.infer<typeof AnswerIdeaRequest>;
