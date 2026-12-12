import {
  AcceptInvitationRequest,
  CreateFestivalRequest,
  InviteRequest,
  PatchAccountRequest,
  PatchFestivalRequest,
  PatchSettingsRequest,
  SetPermissionRequest,
  SetUpAccountRequest,
  StartSupportRequest,
} from '@sidequest/contracts';
import { get, patch, post } from './route';

/** Accounts, roles, the platform and the audit log. An account's role decides in the domain; the festival's key acts as its owner. */
const staff = ['organizer', 'brand', 'artist', 'staff'] as const;
const organizer = ['organizer'] as const;

export const accessRoutes = [
  get('/api/settings', 'public', 'access', 'publicSettings'),
  // The invitation's token travels in the body, never in the URL, so no log keeps it.
  post('/api/auth/invitation', 'public', 'access', 'invitation', { body: AcceptInvitationRequest }),
  post('/api/auth/accept', 'public', 'access', 'accept', { body: SetUpAccountRequest }),
  get('/api/auth/me', staff, 'access', 'me'),

  get('/api/team', staff, 'access', 'team'),
  post('/api/team/invitations', staff, 'access', 'invite', { body: InviteRequest }),
  post('/api/team/invitations/:invitationId/revoke', staff, 'access', 'revokeInvitation'),
  patch('/api/team/accounts/:accountId', staff, 'access', 'patchAccount', { body: PatchAccountRequest }),
  get('/api/audit', organizer, 'access', 'audit'),

  get('/api/platform/overview', organizer, 'access', 'overview'),
  get('/api/platform/festivals', organizer, 'access', 'festivals'),
  post('/api/platform/festivals', organizer, 'access', 'createFestival', { body: CreateFestivalRequest }),
  patch('/api/platform/festivals/:festivalId', organizer, 'access', 'patchFestival', { body: PatchFestivalRequest }),
  get('/api/platform/roles', organizer, 'access', 'roles'),
  patch('/api/platform/roles/:role', organizer, 'access', 'setPermission', { body: SetPermissionRequest }),
  get('/api/platform/settings', organizer, 'access', 'settings'),
  patch('/api/platform/settings', organizer, 'access', 'patchSettings', { body: PatchSettingsRequest }),
  post('/api/platform/support', organizer, 'access', 'startSupport', { body: StartSupportRequest }),
  post('/api/platform/support/end', organizer, 'access', 'endSupport'),
];
