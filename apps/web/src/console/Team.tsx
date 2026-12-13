// People and invitations: the same block for the platform (everyone), a festival (its own people)
// and a brand (its own people). The server decides who is in the list.
import { RoleId, type Account, type InviteResponse, type RoleLevel } from '@sidequest/contracts'
import { LEVEL } from '@sidequest/domain'
import { Link, useRouter } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { apiMode } from '@/api/client'
import { access, levelNames, roleNames } from '@/copy/access'
import { signin } from '@/copy/signin'
import { Button, Chip } from '@/ds'
import { homeOf, useAccess, useCan, useInvite, usePatchAccount, useRevoke, useStartSupport, useTeam } from './access'
import { PersonAvatar, useScopeNames } from './Account'
import { useFestival } from './api'
import { Field } from './parts'
import { Panel, Pending, WriteError } from './StaffFrame'

const copy = access.team
const ORDER: RoleLevel[] = ['platform', 'festival', 'station', 'brand', 'artist']
const when = (iso: string) => new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })

/** The permission prefix that fits where the signed-in person stands. */
const MANAGES: Partial<Record<RoleLevel, 'accounts' | 'team' | 'brand_team'>> = { platform: 'accounts', festival: 'team', brand: 'brand_team' }

export function TeamBlock() {
  const team = useTeam()
  const me = useAccess().data
  const can = useCan()
  const revoke = useRevoke()
  if (!team.data) return <Pending error={team.error} />
  const level = me?.level ?? 'festival'
  const manages = MANAGES[level]
  const canCreate = manages !== undefined && can(`${manages}.create`)
  const canEdit = manages !== undefined && can(`${manages}.edit`)
  const { accounts, invitations } = team.data
  return (
    <div className="console__stack">
      {canCreate && <InviteForm level={level} superAdmin={me?.account.membership.role === 'super_admin'} scopeIds={me?.account.membership.scopeIds ?? []} />}
      {invitations.length > 0 && (
        <Panel eyebrow={copy.openTitle}>
          <ul className="console__list">
            {invitations.map((i) => (
              <li key={i.id} className="access__row">
                <span className="access__grow">
                  <span className="Title-S">{i.name}</span>{' '}
                  <span className="Body-S console__muted">
                    {i.emailMasked} · {roleNames[i.membership.role]}
                    {i.status === 'open' ? ` · ${copy.until(when(i.expiresAt))}` : ''}
                  </span>
                </span>
                <Chip kind="paper" icon={false}>{copy.invitationStatus[i.status]}</Chip>
                {i.status === 'open' && canCreate && (
                  <button type="button" className="tabs__tab" disabled={revoke.isPending} onClick={() => revoke.mutate(i.id)}>
                    {copy.revoke}
                  </button>
                )}
              </li>
            ))}
          </ul>
          <WriteError error={revoke.error} />
        </Panel>
      )}
      {ORDER.map((l) => ({ l, people: accounts.filter((a) => LEVEL[a.membership.role] === l) }))
        .filter(({ people }) => people.length > 0)
        .map(({ l, people }) => (
          <Panel key={l} eyebrow={levelNames[l]} aside={<span className="Body-S console__muted">{copy.people(people.length)}</span>}>
            <ul className="console__list">
              {people.map((a) => (
                <PersonRow key={a.id} account={a} me={a.id === me?.account.id} canEdit={canEdit} superAdmin={me?.account.membership.role === 'super_admin'} canVisit={can('support.create') && l !== 'platform'} />
              ))}
            </ul>
          </Panel>
        ))}
    </div>
  )
}

function PersonRow({ account: a, me, canEdit, superAdmin, canVisit }: { account: Account; me: boolean; canEdit: boolean; superAdmin: boolean; canVisit: boolean }) {
  const patch = usePatchAccount()
  const scopeName = useScopeNames()
  const [visiting, setVisiting] = useState(false)
  const level = LEVEL[a.membership.role]
  // A role of the same level; another level needs a new invitation.
  const roles = RoleId.options.filter((r) => LEVEL[r] === level && (superAdmin || r !== 'super_admin'))
  const editable = canEdit && !me && (superAdmin || a.membership.role !== 'super_admin')
  return (
    <li className="console__quest">
      <div className="access__row">
        <PersonAvatar name={a.name} />
        <div className="access__grow">
          <p className="Title-S">
            {a.name} {me && <span className="Body-S console__muted">({copy.you})</span>}
          </p>
          <p className="Body-S console__muted">
            {a.emailMasked} · {scopeName(a)} · {a.lastActionAt ? copy.last(when(a.lastActionAt)) : copy.never}
          </p>
        </div>
        {editable ? (
          <select className="console__input access__text" style={{ width: 'auto' }} aria-label={copy.role} value={a.membership.role} disabled={patch.isPending} onChange={(e) => patch.mutate({ id: a.id, role: RoleId.parse(e.target.value) })}>
            {roles.map((r) => (
              <option key={r} value={r}>
                {roleNames[r]}
              </option>
            ))}
          </select>
        ) : (
          <Chip kind="paper" icon={false}>{roleNames[a.membership.role]}</Chip>
        )}
        {canVisit && a.status === 'active' && (
          <button type="button" className="tabs__tab" aria-expanded={visiting} onClick={() => setVisiting(!visiting)}>
            {copy.visit}
          </button>
        )}
        {editable && (
          <button type="button" className="tabs__tab" disabled={patch.isPending} onClick={() => patch.mutate({ id: a.id, status: a.status === 'active' ? 'suspended' : 'active' })}>
            {a.status === 'active' ? copy.suspend : copy.restore}
          </button>
        )}
        {a.status === 'suspended' && <Chip kind="boost" icon={false}>{access.signIn.suspended}</Chip>}
      </div>
      {visiting && <VisitForm accountId={a.id} />}
      <WriteError error={patch.error} />
    </li>
  )
}

/** "Enter as" (A12): the reason is mandatory and stays in the audit log. */
function VisitForm({ accountId }: { accountId: string }) {
  const start = useStartSupport()
  const me = useAccess()
  const router = useRouter()
  const [reason, setReason] = useState('')
  const submit = (event: FormEvent) => {
    event.preventDefault()
    start.mutate(
      { accountId, reason },
      {
        onSuccess: async () => {
          const seen = await me.refetch()
          if (seen.data) await router.navigate({ href: homeOf(seen.data) })
        },
      },
    )
  }
  return (
    <form className="access__row" onSubmit={submit}>
      <input className="console__input access__text access__grow" required minLength={5} maxLength={200} placeholder={copy.visitReason} aria-label={copy.visitReason} value={reason} onChange={(e) => setReason(e.target.value)} autoFocus />
      <Button kind="ink" icon={false} type="submit" disabled={start.isPending || reason.trim().length < 5}>
        {copy.visitStart}
      </Button>
      <WriteError error={start.error} />
    </form>
  )
}

/** The roles each level may hand out. */
const CAN_INVITE: Record<RoleLevel, RoleLevel[]> = { platform: ['platform', 'festival', 'station', 'brand', 'artist'], festival: ['festival', 'station', 'brand', 'artist'], brand: ['brand'], artist: [], station: [] }

function InviteForm({ level, superAdmin, scopeIds }: { level: RoleLevel; superAdmin: boolean; scopeIds: string[] }) {
  const festival = useFestival().data
  const invite = useInvite()
  const roles = RoleId.options.filter((r) => CAN_INVITE[level].includes(LEVEL[r]) && (superAdmin || r !== 'super_admin'))
  const [form, setForm] = useState({ name: '', email: '', role: level === 'brand' ? ('brand_editor' as RoleId) : ('moderator' as RoleId), scope: '' })
  const [made, setMade] = useState<InviteResponse | null>(null)
  const [copied, setCopied] = useState(false)
  const target = LEVEL[form.role]
  const scopes = { brand: festival?.brands, artist: festival?.artists, station: festival?.stations }[target as 'brand' | 'artist' | 'station'] ?? []
  const allowed = level === 'brand' ? scopes.filter((s) => scopeIds.includes(s.id)) : scopes
  const scope = form.scope || allowed[0]?.id
  const submit = (event: FormEvent) => {
    event.preventDefault()
    setCopied(false)
    invite.mutate(
      { name: form.name, email: form.email, role: form.role, ...(scope ? { scopeIds: [scope] } : {}) },
      {
        onSuccess: (result) => {
          setMade(result)
          setForm({ ...form, name: '', email: '' })
        },
      },
    )
  }
  const link = made ? `${window.location.origin}/invite/${made.token}` : ''
  return (
    <Panel eyebrow={copy.inviteTitle}>
      <form className="access__form" onSubmit={submit}>
        <Field label={copy.name}>
          <input className="console__input" required minLength={2} maxLength={40} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </Field>
        <Field label={copy.email}>
          <input className="console__input" type="email" required placeholder="maria@example.test" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </Field>
        <Field label={copy.role}>
          <select className="console__input" value={form.role} onChange={(e) => setForm({ ...form, role: RoleId.parse(e.target.value), scope: '' })}>
            {roles.map((r) => (
              <option key={r} value={r}>
                {roleNames[r]}
              </option>
            ))}
          </select>
        </Field>
        {allowed.length > 0 && (
          <Field label={copy.scope[target] ?? ''}>
            <select className="console__input" value={scope} onChange={(e) => setForm({ ...form, scope: e.target.value })}>
              {allowed.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </Field>
        )}
        <Button kind="ink" icon={false} type="submit" disabled={invite.isPending}>
          {copy.submit}
        </Button>
      </form>
      <WriteError error={invite.error} />
      {made && (
        <div className="console__stack" role="status">
          <p className="Title-S">{copy.linkTitle(made.invitation.name)}</p>
          <p className="access__link">{link}</p>
          <div className="console__row">
            <Button kind="ink" icon={false} onClick={() => void navigator.clipboard.writeText(link).then(() => setCopied(true))}>
              {copied ? copy.copied : copy.copyLink}
            </Button>
            <a className="tabs__tab" href={link}>
              {copy.openLink}
            </a>
          </div>
          <p className="Body-S console__muted">{made.mailed ? copy.mailed(made.invitation.emailMasked) : copy.linkNote}</p>
          {made.mailed && apiMode === 'mock' && (
            <Link to="/mail" target="_blank" className="tabs__tab">
              {signin.demo.all}
            </Link>
          )}
        </div>
      )}
    </Panel>
  )
}
