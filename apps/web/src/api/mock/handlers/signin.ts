// Signing in (signin slice).
import { EnterCodeRequest, PasswordSignInRequest, RegisterFanRequest, SaveFanRequest, SendCodeRequest, SignOutRequest, SocialSignInRequest } from '@sidequest/contracts'
import { actorOf, mockApp } from '../host'
import { parseBody } from '../parse'
import { defineHandlers } from '../registry'

export const handlers = defineHandlers({
  'GET /api/auth/options': (c) => mockApp().signin.options(actorOf(c), undefined),
  'POST /api/auth/code': (c) => mockApp().signin.sendCode(actorOf(c), parseBody(SendCodeRequest, c.body)),
  'POST /api/auth/fan/register': (c) => mockApp().signin.register(actorOf(c), parseBody(RegisterFanRequest, c.body)),
  'POST /api/auth/fan/code': (c) => mockApp().signin.fanCode(actorOf(c), parseBody(EnterCodeRequest, c.body)),
  'POST /api/auth/fan/password': (c) => mockApp().signin.fanPassword(actorOf(c), parseBody(PasswordSignInRequest, c.body)),
  'POST /api/auth/fan/social': (c) => mockApp().signin.fanSocial(actorOf(c), parseBody(SocialSignInRequest, c.body)),
  'POST /api/auth/staff/code': (c) => mockApp().signin.staffCode(actorOf(c), parseBody(EnterCodeRequest, c.body)),
  'POST /api/auth/sign-out': (c) => mockApp().signin.signOut(actorOf(c), parseBody(SignOutRequest, c.body)),
  'GET /api/me/account': (c) => mockApp().signin.mine(actorOf(c), undefined),
  'POST /api/me/account': (c) => mockApp().signin.save(actorOf(c), parseBody(SaveFanRequest, c.body)),
})
