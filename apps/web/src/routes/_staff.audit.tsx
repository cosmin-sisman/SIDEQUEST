import type { PermissionModule } from '@sidequest/contracts'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { useAudit } from '@/console/access'
import { Tabs } from '@/console/parts'
import { Panel, Pending, StaffFrame } from '@/console/StaffFrame'
import { access, roleNames } from '@/copy/access'

const copy = access.audit

/** The audit log (A10): who, what, when, before and after. Read from the event log, so nothing edits it. */
export const Route = createFileRoute('/_staff/audit')({ component: AuditScreen })

function AuditScreen() {
  const audit = useAudit()
  const [module, setModule] = useState<PermissionModule | 'all'>('all')
  const rows = audit.data?.filter((r) => module === 'all' || r.module === module) ?? []
  const modules = [...new Set(audit.data?.map((r) => r.module))]
  return (
    <StaffFrame title={copy.title}>
      <p className="Body-M console__muted">{copy.lead}</p>
      {audit.data ? (
        <>
          {modules.length > 1 && <Tabs tabs={[{ id: 'all', name: copy.all }, ...modules.map((m) => ({ id: m, name: access.roles.modules[m] }))]} value={module} onChange={setModule} />}
          <Panel eyebrow={copy.title}>
            {rows.length === 0 && <p className="Body-M console__muted">{copy.none}</p>}
            <ul className="console__list">
              {rows.map((r) => (
                <li key={r.seq} className="access__log">
                  <span className="Mono-M">{new Date(r.at).toLocaleTimeString('en-GB')}</span>
                  <div>
                    <p className="Body-Strong">{r.text}</p>
                    {r.after && (
                      <p className="Body-S">
                        {r.before && r.before !== r.after && <span className="console__muted access__was">{r.before}</span>} {r.after}
                      </p>
                    )}
                    <p className="Body-S console__muted">
                      {r.who}
                      {r.role ? ` · ${roleNames[r.role]}` : ''}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </>
      ) : (
        <Pending error={audit.error} />
      )}
    </StaffFrame>
  )
}
