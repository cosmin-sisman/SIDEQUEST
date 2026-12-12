import { z } from 'zod';
import { Genre, Id } from './content';

// ─── Who the caller is: joining and the fan's own profile ─────────────────

/** POST /api/users: join with a nickname; the tastes from onboarding are optional. */
export const JoinRequest = z.object({
  nickname: z.string().trim().min(2).max(20),
  genres: z.array(Genre).optional(),
  artistIds: z.array(Id).optional(),
  isAdult: z.boolean().optional(),
});
export type JoinRequest = z.infer<typeof JoinRequest>;

export const FanSummary = z.object({ id: Id, nickname: z.string() });
export type FanSummary = z.infer<typeof FanSummary>;

/** The token goes in `Authorization: Bearer <token>`; only its SHA-256 is recorded. */
export const JoinResponse = z.object({ fan: FanSummary, token: z.string().min(32) });
export type JoinResponse = z.infer<typeof JoinResponse>;

/** GET /api/me (fan token). */
export const MeResponse = FanSummary.extend({ points: z.number().int().nonnegative() });
export type MeResponse = z.infer<typeof MeResponse>;
