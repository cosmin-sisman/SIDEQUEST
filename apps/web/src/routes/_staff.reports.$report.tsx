import { ReportName, type FanFile, type FanRow, type ReportBlock, type ReportFilter, type RoleId } from '@sidequest/contracts'
import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { useState } from 'react'
import { useCan, useRoles } from '@/console/access'
import { useFestival } from '@/console/api'
import { Field, Tabs } from '@/console/parts'
import { Block } from '@/console/Report'
import { useExport, useFanRows, useOpenFan, useReport } from '@/console/reports-data'
import { Panel, Pending, StaffFrame, WriteError } from '@/console/StaffFrame'
import { roleNames } from '@/copy/access'
import { genreName } from '@/copy/journey'
import { reportsCopy as copy } from '@/copy/reports'
import { Button } from '@/ds'

/** The detailed reports: fans, behaviour, the festival, and one fan at a time. Each has its own permission, given by the super admin. */
export const Route = createFileRoute('/_staff/reports/$report')({
  params: {
    parse: ({ report }) => {
      const name = ReportName.safeParse(report)
      if (!name.success) throw notFound()
      return { report: name.data }
    },
  },
  component: ReportScreen,
})

function ReportScreen() {
  const { report } = Route.useParams()
  const [filter, setFilter] = useState<ReportFilter>({ who: 'all', part: 'all' })
  return (
    <StaffFrame title={copy.titles[report]}>
      <OpenTo report={report} />
      <div className="report__filters">
        <fieldset>
          <legend className="Label console__muted">{copy.whoLabel}</legend>
          <Tabs tabs={choices(copy.who)} value={filter.who} onChange={(who) => setFilter({ ...filter, who })} />
        </fieldset>
        <fieldset>
          <legend className="Label console__muted">{copy.partLabel}</legend>
          <Tabs tabs={choices(copy.part)} value={filter.part} onChange={(part) => setFilter({ ...filter, part })} />
        </fieldset>
      </div>
      {report === 'people' ? <People filter={filter} /> : <Blocks key={report} report={report} filter={filter} />}
    </StaffFrame>
  )
}
const choices = <T extends string>(names: Record<T, string>) => (Object.keys(names) as T[]).map((id) => ({ id, name: names[id] }))

/** Which roles hold this report now. Only who sees the roles sees this line. */
function OpenTo({ report }: { report: ReportName }) {
  const canSee = useCan()('roles.view')
  return canSee ? <OpenToRoles report={report} /> : null
}
function OpenToRoles({ report }: { report: ReportName }) {
  const roles = useRoles().data
  if (!roles) return null
  const open: RoleId[] = roles.filter((r) => r.grants.some((g) => g.module === `report_${report}` && g.action === 'view' && g.allowed)).map((r) => r.role)
  return (
    <p className="Body-M console__muted">
      {copy.openTo(open.map((r) => roleNames[r]).join(', '))} <Link to="/roles">{copy.change}</Link>
    </p>
  )
}

const isWide = (block: ReportBlock) => block.kind === 'stats' || block.kind === 'table' || (block.kind === 'grid' && block.columns.length > 4) || (block.kind === 'columns' && block.items.length > 10)

function Blocks({ report, filter }: { report: Exclude<ReportName, 'people'>; filter: ReportFilter }) {
  const query = useReport(report, filter)
  const take = useExport(report, filter)
  const canTake = useCan()(`report_${report}.export`)
  if (!query.data) return <Pending error={query.error} />
  const { fans, blocks } = query.data
  return (
    <div className="report" data-stale={query.isPlaceholderData}>
      <p className="Body-M">{copy.counted(fans.counted, fans.simulated)}</p>
      <div className="report__half">
        {blocks.map((block) => (
          <div key={block.id} data-wide={isWide(block)}>
            <Block block={block} downloading={take.isPending} error={take.variables === block.id ? take.error : null} onDownload={canTake ? () => take.mutate(block.id) : undefined} />
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Fan by fan ──────────────────────────────────────────────────────────────

const words = copy.people
type Sort = keyof typeof words.sorts
const PAGE = 20

function People({ filter }: { filter: ReportFilter }) {
  const rows = useFanRows(filter)
  const open = useOpenFan()
  const take = useExport('people', filter)
  const canTake = useCan()('report_people.export')
  const [find, setFind] = useState('')
  const [sort, setSort] = useState<Sort>('points')
  const [group, setGroup] = useState('')
  const [limit, setLimit] = useState(PAGE)
  if (!rows.data) return <Pending error={rows.error} />
  if (open.data) return <File file={open.data} onBack={() => open.reset()} />

  const groups = [...new Set(rows.data.flatMap((r) => r.segments))].sort()
  const value = (r: FanRow) => (sort === 'lastAt' ? Date.parse(r.lastAt ?? '1970-01-01') : r[sort])
  const found = rows.data.filter((r) => r.nickname.toLowerCase().includes(find.trim().toLowerCase()) && (!group || r.segments.includes(group))).sort((a, b) => value(b) - value(a))
  return (
    <div className="report">
      <Panel
        eyebrow={copy.names.people}
        aside={
          canTake && (
            <button type="button" className="report__tool" disabled={take.isPending} onClick={() => take.mutate('people')}>
              {copy.download}
            </button>
          )
        }
      >
        <p className="Body-M console__muted">{words.lead}</p>
        <div className="report__search">
          <Field label={words.search}>
            <input className="console__input" type="search" value={find} onChange={(e) => setFind(e.target.value)} />
          </Field>
          <Field label={words.sort}>
            <select className="console__input" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              {choices(words.sorts).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label={words.group}>
            <select className="console__input" value={group} onChange={(e) => setGroup(e.target.value)}>
              <option value="">{words.allGroups}</option>
              {groups.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </Field>
        </div>
        <p className="Body-S console__muted">{words.shown(Math.min(limit, found.length), found.length)}</p>
        {found.length === 0 && <p className="Body-M">{words.none}</p>}
        <ul className="report__people">
          {found.slice(0, limit).map((r) => (
            <li key={r.id}>
              <button type="button" className="report__fan" disabled={open.isPending} onClick={() => open.mutate(r.id)}>
                <span className="Title-S">{r.nickname}</span>
                <span className="Title-S">
                  {r.points} {words.points}
                </span>
                <span className="Body-S console__muted">{[r.simulated ? words.simulated : words.real, r.account ? words.account : words.guest, ...r.segments].join(' · ')}</span>
                <span className="Body-S console__muted">
                  {r.quests} {words.quests} · {r.actions} {words.actions}
                </span>
              </button>
            </li>
          ))}
        </ul>
        {found.length > limit && (
          <Button kind="secondary" icon={false} onClick={() => setLimit(limit + PAGE)}>
            {words.more}
          </Button>
        )}
        <WriteError error={open.error ?? take.error} />
      </Panel>
    </div>
  )
}

function File({ file, onBack }: { file: FanFile; onBack: () => void }) {
  const timeZone = useFestival().data?.timezone ?? 'UTC'
  const when = (iso: string) => new Intl.DateTimeFormat('en-GB', { timeZone, day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(iso))
  const { fan } = file
  const facts: [string, string][] = [
    [words.facts.genres, file.genres.map(genreName).join(', ')],
    [words.facts.found, file.foundGenres.map(genreName).join(', ')],
    [words.facts.planned, file.planned.join(', ')],
    [words.facts.zones, file.zones.join(', ')],
    [words.facts.crew, file.crew ?? ''],
    [words.facts.met, file.met ?? ''],
    [words.facts.mood, file.mood.join(', ')],
    [words.facts.next, file.next ?? ''],
    [words.facts.age, file.adult ? words.facts.adult : words.facts.minor],
    [words.lastAt, fan.lastAt ? when(fan.lastAt) : ''],
  ]
  return (
    <div className="report">
      <Button kind="secondary" icon={false} onClick={onBack}>
        {words.back}
      </Button>
      <Panel eyebrow={[fan.simulated ? words.simulated : words.real, fan.account ? words.account : words.guest, ...fan.segments].join(' · ')}>
        <h2 className="Display-L">{fan.nickname}</h2>
        <dl className="report__stats">
          {(['points', 'quests', 'actions'] as const).map((k) => (
            <div key={k}>
              <dd className="report__value">{fan[k]}</dd>
              <dt className="Body-S console__muted">{words[k]}</dt>
            </div>
          ))}
        </dl>
        <dl className="report__facts">
          {facts.map(([name, value]) => (
            <div key={name}>
              <dt className="Body-S console__muted">{name}</dt>
              <dd className="Body-Strong">{value || words.facts.nothing}</dd>
            </div>
          ))}
        </dl>
      </Panel>
      <Panel eyebrow={words.timeline}>
        <ol className="report__timeline">
          {file.timeline.map((t, i) => (
            <li key={i}>
              <span className="Body-S console__muted">{when(t.at)}</span>
              <span className="Body-M">{t.text}</span>
              <span className="Body-Strong">{t.points ? `+${t.points}` : ''}</span>
            </li>
          ))}
        </ol>
      </Panel>
    </div>
  )
}
