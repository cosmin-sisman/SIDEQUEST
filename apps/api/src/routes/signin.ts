import { EnterCodeRequest, OpenRegisterRequest, OpenSaveRequest, PasswordSignInRequest, RegisterFanRequest, SaveFanRequest, SendCodeRequest, SignOutRequest, SocialSignInRequest, StaffRegisterRequest } from '@sidequest/contracts';
import { get, post } from './route';

/** Signing in: fans by password, code or social account; staff by a code (the invitation link is in access). */
export const signinRoutes = [
  get('/api/auth/options', 'public', 'signin', 'options'),
  post('/api/auth/code', 'public', 'signin', 'sendCode', { body: SendCodeRequest }),
  post('/api/auth/fan/register', 'public', 'signin', 'register', { body: RegisterFanRequest }),
  post('/api/auth/fan/register-open', 'public', 'signin', 'registerOpen', { body: OpenRegisterRequest }),
  post('/api/auth/fan/code', 'public', 'signin', 'fanCode', { body: EnterCodeRequest }),
  post('/api/auth/fan/password', 'public', 'signin', 'fanPassword', { body: PasswordSignInRequest }),
  post('/api/auth/fan/social', 'public', 'signin', 'fanSocial', { body: SocialSignInRequest }),
  post('/api/auth/staff/code', 'public', 'signin', 'staffCode', { body: EnterCodeRequest }),
  post('/api/auth/staff/password', 'public', 'signin', 'staffPassword', { body: PasswordSignInRequest }),
  post('/api/auth/staff/register', 'public', 'signin', 'staffRegister', { body: StaffRegisterRequest }),
  post('/api/auth/sign-out', 'public', 'signin', 'signOut', { body: SignOutRequest }),
  get('/api/me/account', 'fan', 'signin', 'mine'),
  post('/api/me/account', 'fan', 'signin', 'save', { body: SaveFanRequest }),
  post('/api/me/account/open', 'fan', 'signin', 'saveOpen', { body: OpenSaveRequest }),
];
