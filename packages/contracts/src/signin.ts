import { z } from 'zod';
import { Account, InviteRequest } from './access';
import { Id } from './content';
import { JoinRequest, JoinResponse } from './session';

// Signing in (spec §5, §10.5). A fan: an email with a password or a code, or a social account; a
// nickname alone still works, and can become an account later. Staff: the invitation link the first
// time, then a code sent to their email. Nobody's full email is ever recorded or shown.

export const Email = z.string().trim().toLowerCase().pipe(z.email('That does not look like an email address.').max(254));
export const Password = z.string().min(10, 'A password needs at least 10 characters.').max(200);
export const LoginCode = z.string().regex(/^\d{6}$/, 'The code has 6 digits.');

/** `sign_up`: the address gets a code even when nobody uses it yet. */
export const CodePurpose = z.enum(['fan_sign_in', 'fan_sign_up', 'staff']);
export type CodePurpose = z.infer<typeof CodePurpose>;

/** POST /api/auth/code */
export const SendCodeRequest = z.object({ email: Email, purpose: CodePurpose });
export type SendCodeRequest = z.infer<typeof SendCodeRequest>;
/** The same answer whether or not the address has an account. */
export const SendCodeResponse = z.object({ challengeId: Id, minutes: z.number().int().positive() });
export type SendCodeResponse = z.infer<typeof SendCodeResponse>;

/** POST /api/auth/fan/code and /api/auth/staff/code */
export const EnterCodeRequest = z.object({ challengeId: Id, code: LoginCode });
export type EnterCodeRequest = z.infer<typeof EnterCodeRequest>;
export const StaffSignedIn = z.object({ account: Account, token: z.string().min(32) });
export type StaffSignedIn = z.infer<typeof StaffSignedIn>;

/** POST /api/auth/fan/register: the code proves the address. An address that has an account opens that one. */
export const RegisterFanRequest = EnterCodeRequest.extend({ password: Password, join: JoinRequest });
export type RegisterFanRequest = z.infer<typeof RegisterFanRequest>;
/** POST /api/me/account: a fan who joined with a nickname keeps their points under an email. */
export const SaveFanRequest = EnterCodeRequest.extend({ password: Password });
export type SaveFanRequest = z.infer<typeof SaveFanRequest>;
/** POST /api/auth/fan/password */
export const PasswordSignInRequest = z.object({ email: Email, password: z.string().min(1).max(200) });
export type PasswordSignInRequest = z.infer<typeof PasswordSignInRequest>;

// A server that cannot send email has no codes. There an account opens with its password alone, and
// the address stays unconfirmed. These calls answer `not_connected` as soon as email works.
/** POST /api/auth/fan/register-open */
export const OpenRegisterRequest = z.object({ email: Email, password: Password, join: JoinRequest });
export type OpenRegisterRequest = z.infer<typeof OpenRegisterRequest>;
/** POST /api/me/account/open */
export const OpenSaveRequest = z.object({ email: Email, password: Password });
export type OpenSaveRequest = z.infer<typeof OpenSaveRequest>;
/** POST /api/auth/staff/register: whoever holds the team code picks a role and opens an account, without an invitation. */
export const StaffRegisterRequest = InviteRequest.extend({ email: Email, password: Password, teamCode: z.string().trim().min(1).max(200) });
export type StaffRegisterRequest = z.infer<typeof StaffRegisterRequest>;

export const SocialProvider = z.enum(['google', 'apple']);
export type SocialProvider = z.infer<typeof SocialProvider>;
/** POST /api/auth/fan/social: without `join`, an account nobody linked yet answers `new` with the name to start from. */
export const SocialSignInRequest = z.object({ provider: SocialProvider, credential: z.string().min(1).max(8_000), join: JoinRequest.optional() });
export type SocialSignInRequest = z.infer<typeof SocialSignInRequest>;
export const SocialSignInResponse = z.discriminatedUnion('status', [
  JoinResponse.extend({ status: z.literal('in') }),
  z.object({ status: z.literal('new'), name: z.string() }),
]);
export type SocialSignInResponse = z.infer<typeof SocialSignInResponse>;

/** POST /api/auth/sign-out */
export const SignOutRequest = z.object({ token: z.string().min(1) });
export type SignOutRequest = z.infer<typeof SignOutRequest>;

/** GET /api/auth/options: what this server can do; the screens show only that. */
export const SignInOptions = z.object({ mail: z.boolean(), social: z.array(SocialProvider), teamCode: z.boolean() });
export type SignInOptions = z.infer<typeof SignInOptions>;

/** GET /api/me/account: how the fan gets back in. `email` null: they joined with a nickname only. */
export const FanAccount = z.object({ email: z.string().nullable(), password: z.boolean(), social: z.array(SocialProvider) });
export type FanAccount = z.infer<typeof FanAccount>;

/** The demo only: the invented team, with the address each one signs in with. */
export const DemoPerson = Account.extend({ email: z.string() });
export type DemoPerson = z.infer<typeof DemoPerson>;

/** A message the server writes to one person. The host delivers it; it is never recorded. */
export type Mail = { to: string; subject: string; text: string; code?: string; /** A path inside the app. */ link?: string };
