import type { ActorKind } from '@sidequest/contracts';
import { z } from 'zod';

/** A role key: `role=key` or `role:id=key`, for example `staff:st-pulse=…` (the id is the station, brand, artist or account). */
export type AccessKey = { kind: Exclude<ActorKind, 'fan' | 'system'>; id?: string; key: string };

const AccessKeys = z
  .string()
  .default('')
  .transform((raw, ctx): AccessKey[] => {
    const keys: AccessKey[] = [];
    for (const entry of raw.split(',').map((s) => s.trim()).filter(Boolean)) {
      const match = /^(organizer|staff|brand|artist|account)(?::([^=]+))?=(.{8,})$/.exec(entry);
      if (!match) {
        ctx.addIssue({ code: 'custom', message: `ACCESS_KEYS entry "${entry.split('=')[0]}" is not role[:id]=key (a key of 8+ characters)` });
        return z.NEVER;
      }
      keys.push({ kind: match[1] as AccessKey['kind'], id: match[2], key: match[3]! });
    }
    return keys;
  });

/** An empty value counts as unset. */
const OptionalKey = z
  .string()
  .optional()
  .transform((v) => v?.trim() || undefined);

const Env = z.object({
  PORT: z.coerce.number().int().positive().default(3000),
  /** Origins the web app is served from, comma-separated. */
  WEB_ORIGINS: z
    .string()
    .default('http://localhost:5173')
    .transform((s) => s.split(',').map((o) => o.trim()).filter(Boolean)),
  /** Signs station tokens. */
  APP_SECRET: z.string().min(16),
  ACCESS_KEYS: AccessKeys,
  /** Whoever holds it opens a staff account without an invitation, on a server that has no email. */
  TEAM_CODE: z.string().optional().transform((v) => v?.trim() || undefined).pipe(z.string().min(12).optional()),
  /** Keeps the event log in Postgres when set (#13); fans' photos and clips too, unless MEDIA_DIR is set. */
  DATABASE_URL: z.string().optional(),
  /** Where fans' UGC photos and clips are kept (F18), relative to the working directory. Unset = the database, else .data/media. */
  MEDIA_DIR: OptionalKey,
  /** For development: messages to people (codes, invitations) are written here as files. Unset = no email, and signing in with a code is off. */
  MAIL_DIR: OptionalKey,
  /** Model provider keys (#20). A provider without a key is skipped; with none, the AI functions use their stub. */
  GOOGLE_GENERATIVE_AI_API_KEY: OptionalKey,
  OPENAI_API_KEY: OptionalKey,
  ANTHROPIC_API_KEY: OptionalKey,
  /** Optional: `<key id>:<key secret>` for Higgsfield's generated recap backgrounds (#75). Unset = the plain card, no call. */
  HIGGSFIELD_API_KEY: OptionalKey,
});
export type Env = z.infer<typeof Env>;

/** Parsed once at boot; a bad value stops the process with the variable's name. */
export function parseEnv(source: Record<string, string | undefined>): Env {
  const parsed = Env.safeParse(source);
  if (!parsed.success) {
    const problems = parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
    throw new Error(`Invalid environment: ${problems}`);
  }
  return parsed.data;
}
