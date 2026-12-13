// Invites the first super admin of a server that has nobody yet; everyone else is invited from the app.
//
//   node dist/first-admin.cjs <email> <name>      # with DATABASE_URL and APP_SECRET of that server
//
// Prints the path of a link that works once, for 7 days. The person picks the password on that page.
import { randomUUID } from 'node:crypto';
import { access } from '@sidequest/domain';
import { PgEventLog } from './pg-log';

async function main(): Promise<void> {
  const { DATABASE_URL, APP_SECRET } = process.env;
  const [email, name] = process.argv.slice(2);
  if (!DATABASE_URL || !APP_SECRET || !email || !name) throw new Error('Usage: DATABASE_URL=… APP_SECRET=… node dist/first-admin.cjs <email> <name>');
  const log = await PgEventLog.connect(DATABASE_URL);
  // The server writes the festival's clock into an empty log, and only there: it has to come first.
  if ((await log.all()).length === 0) throw new Error('Open the server once, then run this.');
  const { event, token } = await access.firstAdmin({ secret: APP_SECRET, newId: randomUUID, nowMs: Date.now() }, { email: email.trim().toLowerCase(), name });
  await log.append([event], Date.now());
  await log.close();
  console.log(`/invite/${token}`);
}

void main();
