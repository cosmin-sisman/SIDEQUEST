import { Link } from '@tanstack/react-router'
import { fan as copy } from '@/copy/fan'
import { signin } from '@/copy/signin'
import { Avatar, Points } from '@/ds'
import { useMe } from '@/fan/data'
import { Bell, PhoneAsk } from '@/notify/Notify'

/** "Hi, Mara", the points and the bell: the top of every home, before, live and after. */
export function FanHeader() {
  const me = useMe()
  return (
    <>
      <header className="fan-between fan-now__header">
        <Link to="/account" className="fan-row fan-now__me" aria-label={signin.account.open}>
          <Avatar initials={(me.data?.nickname ?? '?').slice(0, 2)} color="violet" label={me.data?.nickname} />
          <h1 className="Title-M">{me.data ? copy.now.hello(me.data.nickname) : ' '}</h1>
        </Link>
        <div className="fan-row">
          {me.data && <Points value={me.data.points} />}
          <Bell />
        </div>
      </header>
      <PhoneAsk />
    </>
  )
}
