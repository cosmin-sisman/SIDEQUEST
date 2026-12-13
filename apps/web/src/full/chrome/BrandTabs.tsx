// The tab bar that 2 screens share. Made from the design by scripts/design-to-views.mjs.
import { A } from '../link'

/** `at` is the place of the item that is on, counted from 0; -1 when none is. */
export default function BrandTabs({ at }: { at: number }) {
  return (
    <nav className="tabbar" aria-label="Main">
      <A to="SqBHomeM" className={at === 0 ? "tab on" : "tab"}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
        </svg>
        <span>{"Home"}</span>
      </A>
      <A to="SqBBuilderM" className={at === 1 ? "tab on" : "tab"}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M15.500 8.500l-2 5-5 2 2-5z" />
        </svg>
        <span>{"Quests"}</span>
      </A>
      <A to="SqBReportM" className={at === 2 ? "tab on" : "tab"}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3" />
        </svg>
        <span>{"Report"}</span>
      </A>
    </nav>
  )
}
