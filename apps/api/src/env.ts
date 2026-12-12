import type { ActorKind } from '@sidequest/contracts';
import { z } from 'zod';

/** A role key: `role=key` or `role:id=key`, for example `staff:st-pulse=…` (the id is the station or brand). */
export type AccessKey = { kind: Exclude<ActorKind, 'fan' | 'system'>; id?: string; key: string };

const AccessKeys = z
  .string()
  .default('')
  .transform((raw, ctx): AccessKey[] => {
    const keys: AccessKey[] = [];
    for (const entry of raw.split(',').map((s) => s.trim()).filter(Boolean)) {
      const match = /^(organizer|staff|brand)(?::([^=]+))?=(.{8,})$/.exec(entry);
      if (!match) {
        ctx.addIssue({ code: 'custom', message: `ACCESS_KEYS entry "${entry.split('=')[0]}" is not role[:id]=key (a key of 8+ characters)` });
        return z.NEVER;
      }
      keys.push({ kind: match[1] as AccessKey['kind'], id: match[2], key: match[3]! });
    }
    return keys;
  });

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
  /** Not read yet: the Postgres log comes with #13. */
  DATABASE_URL: z.string().optional(),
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
