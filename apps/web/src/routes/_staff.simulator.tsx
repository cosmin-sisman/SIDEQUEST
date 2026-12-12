import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { api } from '@/api/client'
import { simulator as copy } from '@/copy/simulator'
import { Panel, Pending, StaffFrame } from '@/console/StaffFrame'
import '@/sim/simulator.css'

export const Route = createFileRoute('/_staff/simulator')({
  component: SimulatorScreen,
})

// The domain's SimReport (packages/domain/src/sim.ts), parsed at the edge.
const SimRun = z.object({
  compliance: z.number(),
  brandVisits: z.number(),
  peak: z.object({ zoneId: z.string(), name: z.string(), rho: z.number() }),
  minutesOver85BetweenSets: z.number(),
  minutesOver85AtStages: z.number(),
  newFans: z.number(),
  notified: z.number(),
  started: z.number(),
})
type SimRun = z.infer<typeof SimRun>
const SimReport = z.object({
  label: z.literal('SIMULATION'),
  assumptions: z.object({
    from: z.string(),
    to: z.string(),
    seed: z.number(),
    agents: z.number(),
    attendance: z.number(),
    adoption: z.number(),
    firstWaveStartRate: z.number(),
    placesPerWave: z.number(),
    waveEveryMin: z.number(),
  }),
  focusArtist: z.string(),
  betweenSetsZones: z.array(z.string()),
  baseline: SimRun,
  withWaves: z.array(SimRun),
  headline: z.number(),
})

const number = new Intl.NumberFormat('en-GB')

/** Scenario B18, demo minute 3:20: the same simulated evening without and with notifications. */
function SimulatorScreen() {
  const report = useQuery({
    queryKey: ['sim'],
    queryFn: () => api.get('/api/sim', SimReport, { as: 'organizer' }),
    staleTime: Infinity,
  })
  const data = report.data
  const headline = data?.withWaves.find((r) => r.compliance === data.headline)
  const others = data?.withWaves.filter((r) => r !== headline) ?? []

  const metrics: { label: string; hint?: string; value: (r: SimRun) => string }[] = data
    ? [
        { label: copy.visits, value: (r) => number.format(r.brandVisits) },
        {
          label: copy.crowdMinutes,
          hint: copy.crowdMinutesHint(data.betweenSetsZones),
          value: (r) => number.format(r.minutesOver85BetweenSets),
        },
        { label: copy.newFans(data.focusArtist), hint: copy.newFansHint, value: (r) => number.format(r.newFans) },
        { label: copy.peak, value: (r) => copy.peakValue(r.peak.name, r.peak.rho) },
      ]
    : []

  return (
    <StaffFrame title={copy.title}>
      <p className="sim__badge Label">{copy.label}</p>
      <p className="Body-M console__muted">{copy.lead}</p>
      {data && headline ? (
        <div className="console__stack">
          <div className="sim__table" role="table" aria-label={copy.title}>
            <div className="sim__row sim__row--head" role="row">
              <span role="columnheader" />
              <span className="Label console__muted" role="columnheader">
                {copy.without}
              </span>
              <span className="Label" role="columnheader">
                {copy.with(headline.compliance)}
              </span>
            </div>
            {metrics.map((m) => (
              <div key={m.label} className="sim__row" role="row">
                <span role="rowheader">
                  <span className="Title-S">{m.label}</span>
                  {m.hint && <span className="Body-S console__muted sim__hint">{m.hint}</span>}
                </span>
                <span className="Display-L sim__value console__muted" role="cell">
                  {m.value(data.baseline)}
                </span>
                <span className="Display-L sim__value" role="cell">
                  {m.value(headline)}
                </span>
              </div>
            ))}
          </div>
          <p className="Body-S console__muted">{copy.notified(headline.notified, headline.started)}</p>

          <Panel eyebrow={copy.hypotheses}>
            <div className="sim__hypotheses">
              {others.map((r) => (
                <div key={r.compliance} className="sim__hypothesis">
                  <p className="Title-S">{copy.hypothesis(r.compliance)}</p>
                  {metrics.slice(0, 3).map((m) => (
                    <p key={m.label} className="Body-S">
                      <span className="console__muted">{m.label}: </span>
                      <span className="Mono-M">{m.value(r)}</span>
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </Panel>

          <p className="Body-S console__muted">{copy.stages(data.baseline.minutesOver85AtStages)}</p>

          <Panel eyebrow={copy.assumptionsTitle}>
            <ul className="Body-S sim__assumptions">
              {copy.assumptions(data.assumptions).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </Panel>
        </div>
      ) : report.isPending ? (
        <p className="Body-M console__muted">{copy.loading}</p>
      ) : (
        <Pending error={report.error} />
      )}
    </StaffFrame>
  )
}
