import { LEVEL } from '@sidequest/domain'
import { createFileRoute } from '@tanstack/react-router'
import { useAccept, useInvitation } from '@/console/access'
import { useEnter } from '@/console/Account'
import { WriteError } from '@/console/StaffFrame'
import { access, levelNames, roleNames } from '@/copy/access'
import { Button } from '@/ds'
import '@/console/console.css'

const copy = access.invite

/** An invitation link: what it gives, and one button. It works once. */
export const Route = createFileRoute('/_staff/invite/$token')({ component: InviteScreen })

function InviteScreen() {
  const { token } = Route.useParams()
  const preview = useInvitation(token)
  const accept = useAccept()
  const enter = useEnter()
  if (preview.isPending) return <p className="Body-M console__muted">{access.loading}</p>
  if (!preview.data) return <h1 className="Title-M">{copy.unknown}</h1>
  const { invitation, festivalName, scopeName } = preview.data
  const { role } = invitation.membership
  const where = scopeName && festivalName ? `${scopeName} at ${festivalName}` : (festivalName ?? levelNames[LEVEL[role]])
  return (
    <div className="console console__gate">
      <h1 className="Display-L">{copy.title(invitation.name)}</h1>
      <p className="Body-M">{copy.body(invitation.invitedBy, roleNames[role], where)}</p>
      {invitation.status === 'open' ? (
        <Button kind="ink" disabled={accept.isPending} onClick={() => accept.mutate(token, { onSuccess: (done) => void enter(done.token) })}>
          {copy.accept}
        </Button>
      ) : (
        <p className="Title-S">{copy.closed[invitation.status]}</p>
      )}
      <WriteError error={accept.error} />
    </div>
  )
}
