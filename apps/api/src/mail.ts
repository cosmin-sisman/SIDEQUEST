import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import type { Mail } from '@sidequest/contracts';

/** Development's email: one file per message, so the flows can be tried without a provider. Nothing is logged. */
export function mailToFiles(dir: string, origin: string): (mail: Mail) => Promise<void> {
  return async (mail) => {
    await mkdir(resolve(dir), { recursive: true });
    const body = [`To: ${mail.to}`, `Subject: ${mail.subject}`, '', mail.text, ...(mail.link ? ['', `${origin}${mail.link}`] : [])].join('\n');
    await writeFile(resolve(dir, `${Date.now()}-${randomUUID()}.txt`), body, { mode: 0o600 });
  };
}
