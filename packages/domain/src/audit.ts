// The audit log (F19, F20): which events a person's decision leaves behind, in words, with the value
// before and after. Derived from the event log, so nobody can edit it and nothing is recorded twice.
import type { Festival, PermissionModule, StoredEvent } from '@sidequest/contracts';
import type { AccessState } from './access';
import { BASE } from './access-rules';
import { payloadOf } from './kernel';

/**
 * `key` names the thing that changed: its latest `after` is the next line's `before`, and `start` is
 * what it was before anyone touched it. A line without a key only says what happened.
 */
export type AuditEntry = { module: PermissionModule; text: string; key?: string; after?: string | null; start?: string | null };

/** Who "invited" somebody who opened the account alone, with the team code. */
export const TEAM_CODE = 'the team code';

const yesNo = (on: boolean) => (on ? 'on' : 'off');
const limit = (n: number | null) => (n === null ? 'no limit' : String(n));
const words = (patch: object) =>
  Object.entries(patch)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => `${k.replaceAll('_', ' ')} ${typeof v === 'boolean' ? yesNo(v) : Array.isArray(v) ? v.join(', ') || 'none' : String(v)}`)
    .join(' · ');
/** The same fields as `patch`, with the values `from` holds: what they were. */
const same = (patch: object, from: object) => Object.fromEntries(Object.keys(patch).map((k) => [k, (from as Record<string, unknown>)[k]]));

/** The line an event adds to the log, or null: fans, stations and the system leave none. */
export function auditEntry(event: StoredEvent, access: AccessState, content: Festival): AuditEntry | null {
  if (!['organizer', 'brand', 'artist', 'account'].includes(event.actor.kind)) return null;
  const quest = (id: string) => content.quests.find((q) => q.id === id)?.title ?? id;
  const zone = (id: string) => content.zones.find((z) => z.id === id)?.name ?? id;
  const brand = (id: string) => content.brands.find((b) => b.id === id)?.name ?? id;
  const account = (id: string) => access.accounts.find((a) => a.id === id);
  const festival = (id: string) => access.festivals.find((f) => f.id === id);
  const time = (iso: string) => new Intl.DateTimeFormat('en-GB', { weekday: 'short', hour: '2-digit', minute: '2-digit', timeZone: content.timezone }).format(Date.parse(iso));

  switch (event.type) {
    // People and roles
    case 'account_invited': {
      const { invitation } = payloadOf(event, 'account_invited')!;
      return { module: 'team', text: `Invited ${invitation.name} as ${invitation.membership.role}` };
    }
    case 'invitation_revoked': {
      const { invitationId } = payloadOf(event, 'invitation_revoked')!;
      const name = access.invitations.find((x) => x.invitation.id === invitationId)?.invitation.name;
      return { module: 'team', text: `Cancelled the invitation for ${name ?? invitationId}` };
    }
    case 'invitation_accepted': {
      const { invitationId } = payloadOf(event, 'invitation_accepted')!;
      const by = access.invitations.find((x) => x.invitation.id === invitationId)?.invitation.invitedBy;
      return { module: 'team', text: by === TEAM_CODE ? 'Opened the account with the team code' : 'Set up the account from the invitation' };
    }
    case 'staff_signed_in':
      return { module: 'team', text: 'Signed in' };
    case 'account_updated': {
      const { accountId, ...patch } = payloadOf(event, 'account_updated')!;
      const before = account(accountId)!;
      const was = { ...(patch.status ? { status: before.status } : {}), ...(patch.role ? { role: before.membership.role } : {}) };
      return { module: 'team', text: `Changed ${before.name}'s access`, key: `account:${accountId}:${Object.keys(patch).join()}`, after: words(patch), start: words(was) };
    }
    case 'permission_set': {
      const { role, module, action, allowed } = payloadOf(event, 'permission_set')!;
      return { module: 'roles', text: `${role}: ${module}.${action}`, key: `${role}:${module}.${action}`, after: yesNo(allowed), start: yesNo(BASE[role][module]?.includes(action) ?? false) };
    }
    case 'fan_file_opened':
      return { module: 'report_people', text: `Opened the file of fan ${payloadOf(event, 'fan_file_opened')!.fanId}` };
    case 'report_exported': {
      const { report, block, rows } = payloadOf(event, 'report_exported')!;
      return { module: `report_${report}`, text: `Downloaded “${block}” (${rows} rows)` };
    }
    case 'support_started': {
      const { accountId, reason } = payloadOf(event, 'support_started')!;
      return { module: 'support', text: `Looked as ${account(accountId)?.name ?? accountId}: “${reason}”` };
    }
    case 'support_ended':
      return { module: 'support', text: 'Ended the support visit' };

    // The platform
    case 'festival_added': {
      const { festival: added } = payloadOf(event, 'festival_added')!;
      return { module: 'festivals', text: `Added ${added.name}, ${added.city}` };
    }
    case 'festival_updated': {
      const { festivalId, patch } = payloadOf(event, 'festival_updated')!;
      const before = festival(festivalId)!;
      const flat = { ...(patch.status ? { status: patch.status } : {}), ...patch.modules, ...patch.limits };
      const was = { ...before.modules, ...before.limits, status: before.status };
      return { module: 'festivals', text: `Changed ${before.name}`, key: `festival:${festivalId}:${Object.keys(flat).join()}`, after: words(flat), start: words(same(flat, was)) };
    }
    case 'settings_updated': {
      const { patch } = payloadOf(event, 'settings_updated')!;
      return { module: 'defaults', text: 'Changed the platform settings', key: `settings:${Object.keys(patch).join()}`, after: words(patch), start: words(same(patch, access.settings)) };
    }

    // Brands
    case 'brand_policy_set': {
      const { brandId, patch } = payloadOf(event, 'brand_policy_set')!;
      const { questsPerBrand, boostsPerBrand } = access.festivals.find((f) => !f.sample)!.limits;
      const first = { questsMax: questsPerBrand, boostsMax: boostsPerBrand, stats: 'all' };
      return { module: 'partners', text: `Changed what ${brand(brandId)} may do`, key: `policy:${brandId}:${Object.keys(patch).join()}`, after: words(patch), start: words(same(patch, first)) };
    }
    case 'boost_requested': {
      const { boost } = payloadOf(event, 'boost_requested')!;
      return { module: 'partners', text: `${brand(boost.brandId)} asked for a ${boost.multiplier}× boost, ${time(boost.start)}`, key: `boost:${boost.id}`, after: 'waiting' };
    }
    case 'boost_decided': {
      const { boostId, approved } = payloadOf(event, 'boost_decided')!;
      return { module: 'partners', text: 'Answered a boost request', key: `boost:${boostId}`, after: approved ? 'approved' : 'rejected' };
    }
    case 'brand_page_sent': {
      const { brandId, page } = payloadOf(event, 'brand_page_sent')!;
      return { module: 'partners', text: `${brand(brandId)} sent a new page: “${page.headline}”`, key: `page:${brandId}`, after: 'waiting' };
    }
    case 'brand_page_decided': {
      const { brandId, approved } = payloadOf(event, 'brand_page_decided')!;
      return { module: 'partners', text: `Answered ${brand(brandId)}'s page`, key: `page:${brandId}`, after: approved ? 'approved' : 'rejected' };
    }
    case 'campaign_proposed': {
      const { proposals } = payloadOf(event, 'campaign_proposed')!;
      return { module: 'partners', text: `${brand(proposals[0]!.brandId)} proposed ${proposals.map((p) => `“${p.draft.title}”`).join(', ')}` };
    }
    case 'campaign_proposal_decided': {
      const { decision, questId } = payloadOf(event, 'campaign_proposal_decided')!;
      return { module: 'quests', text: `${decision === 'approved' ? 'Approved' : 'Dismissed'} a brand's quest${questId ? '' : ' idea'}` };
    }

    // The festival
    case 'quest_created':
      return { module: 'quests', text: `Added the quest “${payloadOf(event, 'quest_created')!.quest.title}”` };
    case 'quest_updated': {
      const { questId, ...patch } = payloadOf(event, 'quest_updated')!;
      const plain = { ...patch, ...('window' in patch ? { window: patch.window ? `${time(patch.window.start)} to ${time(patch.window.end)}` : 'all day' } : {}) };
      const original = content.quests.find((q) => q.id === questId);
      const was = original && { ...original, paused: original.paused ?? false, window: original.window ? `${time(original.window.start)} to ${time(original.window.end)}` : 'all day' };
      return { module: 'quests', text: `Changed “${quest(questId)}”`, key: `quest:${questId}:${Object.keys(patch).join()}`, after: words(plain), start: was ? words(same(plain, was)) : null };
    }
    case 'quest_places_set': {
      const { questId, maxPeople } = payloadOf(event, 'quest_places_set')!;
      return { module: 'quests', text: `Places on “${quest(questId)}”`, key: `places:${questId}`, after: limit(maxPeople) };
    }
    case 'zone_places_set': {
      const { zoneId, maxPeople } = payloadOf(event, 'zone_places_set')!;
      return { module: 'crowd', text: `People sent to ${zone(zoneId)}`, key: `zone:${zoneId}`, after: limit(maxPeople) };
    }
    case 'zone_density_overridden': {
      const { zoneId, rho } = payloadOf(event, 'zone_density_overridden')!;
      return { module: 'crowd', text: `Crowd at ${zone(zoneId)}`, key: `density:${zoneId}`, after: rho === null ? 'simulation' : `${Math.round(rho * 100)}%`, start: 'simulation' };
    }
    case 'concert_moved': {
      const { concertId, start } = payloadOf(event, 'concert_moved')!;
      const concert = content.concerts.find((c) => c.id === concertId);
      const artist = content.artists.find((a) => a.id === concert?.artistId)?.name ?? concertId;
      return { module: 'program', text: `Moved ${artist}`, key: `concert:${concertId}`, after: time(start), start: concert ? time(concert.start) : null };
    }
    case 'campaign_set': {
      const { questId, active } = payloadOf(event, 'campaign_set')!;
      return { module: 'notifications', text: `Notifications for “${quest(questId)}”`, key: `campaign:${questId}`, after: yesNo(active), start: 'off' };
    }
    case 'broadcast_created': {
      const { draft, from, waiting, broadcastId } = payloadOf(event, 'broadcast_created')!;
      const partner = from.kind === 'brand' ? brand(from.id!) : content.artists.find((a) => a.id === from.id)?.name;
      return { module: 'notifications', text: waiting ? `${partner} asked to write to fans: “${draft.title}”` : `Wrote to fans: “${draft.title}”`, ...(waiting ? { key: `broadcast:${broadcastId}`, after: 'waiting' } : {}) };
    }
    case 'broadcast_decided': {
      const { broadcastId, approved } = payloadOf(event, 'broadcast_decided')!;
      return { module: 'notifications', text: "Answered a partner's message", key: `broadcast:${broadcastId}`, after: approved ? 'approved' : 'rejected' };
    }
    case 'broadcast_stopped':
      return { module: 'notifications', text: 'Stopped a message to fans' };
    case 'moment_launched':
      return { module: 'notifications', text: `Started the moment “${payloadOf(event, 'moment_launched')!.title}”` };
    case 'ugc_moderated': {
      const { decision, reason } = payloadOf(event, 'ugc_moderated')!;
      return { module: 'moderation', text: `${decision === 'approved' ? 'Approved' : 'Rejected'} a fan's moment${reason ? `: ${reason}` : ''}` };
    }
    case 'fraud_decided': {
      const { action, pointsCancelled } = payloadOf(event, 'fraud_decided')!;
      return { module: 'fraud', text: action === 'cancel' ? `Took back ${pointsCancelled} points` : 'Kept the points of a flagged check-in' };
    }
    default:
      return null;
  }
}
