import { FestivalModule, type FestivalAdmin } from '@sidequest/contracts'
import { access } from '@/copy/access'
import { useCan, usePatchFestival } from './access'
import { Switch } from './parts'
import { WriteError } from './StaffFrame'

/** The parts of the app a festival turns on and off; each one changes every fan's phone at once. */
export function ModuleSwitches({ festival }: { festival: FestivalAdmin }) {
  const patch = usePatchFestival()
  const canEdit = useCan()('festivals.edit')
  return (
    <>
      {FestivalModule.options.map((module) => {
        const [label, note] = access.modules.names[module]
        return (
          <Switch
            key={module}
            label={label}
            note={note}
            checked={festival.modules[module]}
            disabled={!canEdit || patch.isPending}
            onChange={(on) => patch.mutate({ id: festival.id, modules: { [module]: on } })}
          />
        )
      })}
      <WriteError error={patch.error} />
    </>
  )
}
