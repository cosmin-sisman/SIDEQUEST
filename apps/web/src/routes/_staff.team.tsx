import { createFileRoute } from '@tanstack/react-router'
import { StaffFrame } from '@/console/StaffFrame'
import { TeamBlock } from '@/console/Team'
import { access } from '@/copy/access'

/** Accounts and invitations (A04, A14): the platform sees everyone, a festival its own people. */
export const Route = createFileRoute('/_staff/team')({
  component: () => (
    <StaffFrame title={access.team.title}>
      <p className="Body-M console__muted">{access.team.lead}</p>
      <TeamBlock />
    </StaffFrame>
  ),
})
