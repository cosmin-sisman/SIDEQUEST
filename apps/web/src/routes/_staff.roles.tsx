import { PermissionAction, type RoleId } from '@sidequest/contracts'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { useCan, useRoles, useSetPermission } from '@/console/access'
import { Tabs } from '@/console/parts'
import { Panel, Pending, StaffFrame, WriteError } from '@/console/StaffFrame'
import { access, levelNames, roleNames } from '@/copy/access'

const copy = access.roles

/** Roles and permissions (A05): one role at a time, what it may do in each part of the product. */
export const Route = createFileRoute('/_staff/roles')({ component: RolesScreen })

function RolesScreen() {
  const roles = useRoles()
  const set = useSetPermission()
  const canEdit = useCan()('roles.edit')
  const [picked, setPicked] = useState<RoleId>('festival_editor')
  const role = roles.data?.find((r) => r.role === picked)
  // `delete` belongs to no module yet: a column only shows when some module has it.
  const actions = PermissionAction.options.filter((a) => role?.grants.some((g) => g.action === a))
  // A module this role can never reach would be a row of grey zeros.
  const modules = [...new Set(role?.grants.map((g) => g.module))].filter((m) => role?.grants.some((g) => g.module === m && (g.allowed || !g.locked)))
  return (
    <StaffFrame title={copy.title}>
      <p className="Body-M console__muted">{copy.lead}</p>
      {roles.data && role ? (
        <>
          <Tabs tabs={roles.data.map((r) => ({ id: r.role, name: roleNames[r.role] }))} value={picked} onChange={setPicked} />
          <Panel eyebrow={`${roleNames[role.role]} · ${levelNames[role.level]}`} aside={<span className="Body-S console__muted">{copy.people(role.accounts)}</span>}>
            <div className="matrix__scroll">
              <table className="matrix">
                <thead>
                  <tr className="Label console__muted">
                    <th />
                    {actions.map((a) => (
                      <th key={a}>{copy.actions[a]}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {modules.map((module) => (
                    <tr key={module}>
                      <th scope="row" className="Body-Strong">
                        {copy.modules[module]}
                      </th>
                      {actions.map((action) => {
                        const cell = role.grants.find((g) => g.module === module && g.action === action)
                        return (
                          <td key={action} className={`matrix__cell${cell?.locked ? ' matrix__cell--locked' : ''}`}>
                            {cell && (
                              <input
                                type="checkbox"
                                aria-label={`${copy.modules[module]}: ${copy.actions[action]}`}
                                checked={cell.allowed}
                                disabled={cell.locked || !canEdit || set.isPending}
                                onChange={(e) => set.mutate({ role: picked, module, action, allowed: e.target.checked })}
                              />
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <WriteError error={set.error} />
            <p className="Body-S console__muted">{canEdit ? copy.locked : copy.readOnly}</p>
          </Panel>
        </>
      ) : (
        <Pending error={roles.error} />
      )}
    </StaffFrame>
  )
}
