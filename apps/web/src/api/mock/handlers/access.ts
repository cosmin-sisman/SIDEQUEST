// Accounts, roles, the platform and the audit log (access slice).
import {
  AcceptInvitationRequest,
  CreateFestivalRequest,
  InviteRequest,
  PatchAccountRequest,
  PatchFestivalRequest,
  PatchSettingsRequest,
  RoleId,
  SetPermissionRequest,
  SetUpAccountRequest,
  StartSupportRequest,
} from '@sidequest/contracts'
import { actorOf, mockApp } from '../host'
import { parseBody } from '../parse'
import { defineHandlers } from '../registry'

export const handlers = defineHandlers({
  'GET /api/settings': (c) => mockApp().access.publicSettings(actorOf(c), undefined),
  'POST /api/auth/invitation': (c) => mockApp().access.invitation(actorOf(c), parseBody(AcceptInvitationRequest, c.body)),
  'POST /api/auth/accept': (c) => mockApp().access.accept(actorOf(c), parseBody(SetUpAccountRequest, c.body)),
  'GET /api/auth/me': (c) => mockApp().access.me(actorOf(c), undefined),
  // The sign-in page's list of people, in the demo only: the API has no such route.
  'GET /api/demo/accounts': () => mockApp().access.demoAccounts({ kind: 'system' }, undefined),


  'GET /api/team': (c) => mockApp().access.team(actorOf(c), undefined),
  'POST /api/team/invitations': (c) => mockApp().access.invite(actorOf(c), parseBody(InviteRequest, c.body)),
  'POST /api/team/invitations/:id/revoke': (c) => mockApp().access.revokeInvitation(actorOf(c), { invitationId: c.params.id! }),
  'PATCH /api/team/accounts/:id': (c) => mockApp().access.patchAccount(actorOf(c), { ...parseBody(PatchAccountRequest, c.body), accountId: c.params.id! }),
  'GET /api/audit': (c) => mockApp().access.audit(actorOf(c), undefined),

  'GET /api/platform/overview': (c) => mockApp().access.overview(actorOf(c), undefined),
  'GET /api/platform/festivals': (c) => mockApp().access.festivals(actorOf(c), undefined),
  'POST /api/platform/festivals': (c) => mockApp().access.createFestival(actorOf(c), parseBody(CreateFestivalRequest, c.body)),
  'PATCH /api/platform/festivals/:id': (c) => mockApp().access.patchFestival(actorOf(c), { ...parseBody(PatchFestivalRequest, c.body), festivalId: c.params.id! }),
  'GET /api/platform/roles': (c) => mockApp().access.roles(actorOf(c), undefined),
  'PATCH /api/platform/roles/:role': (c) => mockApp().access.setPermission(actorOf(c), { ...parseBody(SetPermissionRequest, c.body), role: parseBody(RoleId, c.params.role) }),
  'GET /api/platform/settings': (c) => mockApp().access.settings(actorOf(c), undefined),
  'PATCH /api/platform/settings': (c) => mockApp().access.patchSettings(actorOf(c), parseBody(PatchSettingsRequest, c.body)),
  'POST /api/platform/support': (c) => mockApp().access.startSupport(actorOf(c), parseBody(StartSupportRequest, c.body)),
  'POST /api/platform/support/end': (c) => mockApp().access.endSupport(actorOf(c), undefined),
})
