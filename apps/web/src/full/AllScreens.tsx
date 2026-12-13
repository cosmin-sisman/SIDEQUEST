import { useEffect } from 'react'
import { full as copy } from '@/copy/full'
import { ScreenLink } from './link'
import { FLOWS, SCREENS, ZONES } from './registry'
import './full.css'
import './stage.css'

/** Every screen of the Full app design on one page: the 10 flows, then the screens zone by zone. */
export function AllScreens() {
  useEffect(() => {
    const before = document.title
    document.title = `${copy.all.title} · ${copy.titleSuffix}`
    return () => void (document.title = before)
  }, [])

  return (
    <div className="sq-stage sq-stage--all">
      <main className="sqa sq-all">
        <header className="col g14">
          <h1 className="dsp f44">{copy.all.title}</h1>
          <p className="mut f17">{copy.all.lead}</p>
          <ScreenLink slug="" className="bt md">
            {copy.all.open}
          </ScreenLink>
        </header>

        <section className="col g16">
          <h2 className="dsp f26">{copy.all.flows}</h2>
          <div className="sq-all__grid">
            {FLOWS.map((flow) => (
              <article key={flow.n} className="card col g10 sq-all__flow">
                <span className="rw jb g8">
                  <span className="cp sm lime mono">{copy.flowBar.flow(flow.n)}</span>
                  <span className="mut f13">{copy.all.steps(flow.steps.length)}</span>
                </span>
                <h3 className="b f17">{flow.title}</h3>
                <p className="mut f14">{flow.about}</p>
                <ol className="sq-all__steps">
                  {flow.steps.map((step) => (
                    <li key={step.step}>
                      <ScreenLink slug={step.slug}>{step.title}</ScreenLink>
                    </li>
                  ))}
                </ol>
                {flow.steps[0] && (
                  <ScreenLink slug={flow.steps[0].slug} className="bt sm">
                    {copy.all.start}
                  </ScreenLink>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="col g16">
          <h2 className="dsp f26">{copy.all.zones}</h2>
          {ZONES.map((zone) => (
            <div key={zone} className="col g10">
              <h3 className="b f17 lime">{zone}</h3>
              <div className="sq-all__grid sq-all__grid--tight">
                {SCREENS.filter((screen) => screen.zone === zone).map((screen) => (
                  <ScreenLink key={screen.slug} slug={screen.slug} className="card col g4 sq-all__screen">
                    <span className="b">{screen.title}</span>
                    {screen.about && <span className="mut f13">{screen.about}</span>}
                  </ScreenLink>
                ))}
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  )
}
