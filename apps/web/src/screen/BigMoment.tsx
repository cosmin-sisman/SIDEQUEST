// The big screen joins the moment: the same colour as the phones, and the live count. After the
// festival it shows the fans' words.
import type { ReactNode } from 'react'
import { journey } from '@/copy/journey'
import { WordCloud } from '@/journey/AfterHome'
import { usePublicMoment } from '@/journey/data'
import { useMomentStage } from '@/journey/Moment'
import './screen.css'

export function BigMoment({ children }: { children: ReactNode }) {
  const data = usePublicMoment().data
  const moment = data?.moment ?? null
  const at = useMomentStage(moment)

  if (moment && at) {
    return (
      <section className={at.stage === 'calling' ? 'moment' : 'moment moment--lit'} style={at.stage === 'calling' ? undefined : { background: at.color }}>
        {at.stage === 'calling' ? (
          <>
            <p className="Title-M">{journey.screen.get}</p>
            <p className="screen__moment">{moment.title}</p>
            <p className="screen__number">{at.secondsLeft}</p>
          </>
        ) : (
          <>
            <p className="screen__number">{moment.joined}</p>
            <p className="screen__moment">{at.stage === 'live' ? journey.moment.live : journey.moment.over(moment.joined)}</p>
          </>
        )}
        {moment.simulated > 0 && <p className="Body-M">{journey.moment.simulated(moment.simulated)}</p>}
      </section>
    )
  }
  if (data?.phase === 'after' && data.words.length > 0) {
    return (
      <section className="screen__words">
        <h1 className="screen__title">{journey.screen.words}</h1>
        <WordCloud words={data.words} />
      </section>
    )
  }
  return children
}
