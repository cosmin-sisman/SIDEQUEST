import { fan as copy } from '@/copy/fan'
import { Avatar, Points } from '@/ds'
import { useMe } from '@/fan/data'

/** "Hi, Mara" and the points: the top of every home, before, live and after. */
export function FanHeader() {
  const me = useMe()
  return (
    <header className="fan-between fan-now__header">
      <div className="fan-row">
        <Avatar initials={(me.data?.nickname ?? '?').slice(0, 2)} color="violet" label={me.data?.nickname} />
        <h1 className="Title-M">{me.data ? copy.now.hello(me.data.nickname) : ' '}</h1>
      </div>
      {me.data && <Points value={me.data.points} />}
    </header>
  )
}
