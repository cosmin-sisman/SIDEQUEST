// The tab bar that 21 screens share. Made from the design by scripts/design-to-views.mjs.
import { A } from '../link'

/** `at` is the place of the item that is on, counted from 0; -1 when none is. */
export default function FanTabs({ at }: { at: number }) {
  return (
    <nav className="tabbar" aria-label="Main">
      <A to="SqTodayM" className={at === 0 ? "tab on" : "tab"}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
        <span>{"Today"}</span>
      </A>
      <A to="SqQuestsM" className={at === 1 ? "tab on" : "tab"}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M15.500 8.500l-2 5-5 2 2-5z" />
        </svg>
        <span>{"Quests"}</span>
      </A>
      <A to="SqMapM" className={at === 2 ? "tab on" : "tab"}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
        <span>{"Map"}</span>
      </A>
      <A to="SqWalletM" className={at === 3 ? "tab on" : "tab"}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
        </svg>
        <span>{"Rewards"}</span>
      </A>
      <A to="SqProfileM" className={at === 4 ? "tab on" : "tab"}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="4" />
          <path d="M4.500 20.500c1-4 4-6 7.500-6s6.500 2 7.500 6" />
        </svg>
        <span>{"You"}</span>
      </A>
    </nav>
  )
}
