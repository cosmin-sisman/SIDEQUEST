import Link from "next/link";

import type { Account } from "@/features/auth/queries";
import { SettingToggle } from "@/features/auth/ui";
// Design: design-ref/SqNotifsM.dc.html (phone, 390)
export default function SqNotifsM({ a }: { a: Account }) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "1196px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "36px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/settings" aria-label="Back">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <span className="b f16">
          Notifications
        </span>
        <span style={{ width: "44px" }} />
      </div>
      <div className="px col g16" style={{ paddingTop: "20px" }}>
        <div className="card" style={{ padding: "14px 16px" }}>
          <div className="rw jb">
            <span className="col">
              <span className="b">
                Quiet hours
              </span>
              <span className="mut f13">
                Nothing between 23:00 and 08:00, except live moments you opted into.
              </span>
            </span>
            <SettingToggle path="notifications.quiet_hours" on={a.set("notifications.quiet_hours", true)} />
          </div>
        </div>
        <div className="col g8">
          <span className="lab">
            Quests
          </span>
          <div className="card">
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M15.500 8.500l-2 5-5 2 2-5z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  A new quest near you
                </span>
                <span className="mut f13">
                  At most two a day
                </span>
              </span>
              <SettingToggle path="notifications.new_quest" on={a.set("notifications.new_quest", true)} />
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ffc83a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Daily quest reminder
                </span>
                <span className="mut f13">
                  At 18:00 if you have not played
                </span>
              </span>
              <SettingToggle path="notifications.daily_reminder" on={a.set("notifications.daily_reminder", true)} />
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ff5b3a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Your streak is about to end
                </span>
                <span className="mut f13">
                  Two hours before midnight
                </span>
              </span>
              <SettingToggle path="notifications.streak_ending" on={a.set("notifications.streak_ending", true)} />
            </div>
          </div>
        </div>
        <div className="col g8">
          <span className="lab">
            At events
          </span>
          <div className="card">
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Live moments
                </span>
                <span className="mut f13">
                  They last a few minutes, so we ping right away
                </span>
              </span>
              <SettingToggle path="notifications.live_moments" on={a.set("notifications.live_moments", true)} />
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ffc83a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Limited drops
                </span>
                <span className="mut f13">
                  When a drop opens and when stock runs low
                </span>
              </span>
              <SettingToggle path="notifications.limited_drops" on={a.set("notifications.limited_drops", true)} />
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Schedule changes
                </span>
                <span className="mut f13">
                  Only for artists you saved
                </span>
              </span>
              <SettingToggle path="notifications.schedule_changes" on={a.set("notifications.schedule_changes", true)} />
            </div>
          </div>
        </div>
        <div className="col g8">
          <span className="lab">
            Friends and partners
          </span>
          <div className="card">
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="8" r="3.5" />
                  <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Friend challenges and invites
                </span>
              </span>
              <SettingToggle path="notifications.friend_challenges" on={a.set("notifications.friend_challenges", true)} />
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#8c6bff" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  A friend arrived at the event
                </span>
              </span>
              <SettingToggle path="notifications.friend_arrived" on={a.set("notifications.friend_arrived", false)} />
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ff5b3a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M10 20v-6h4v6" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Offers from partners you follow
                </span>
                <span className="mut f13">
                  Brisa, Nord
                </span>
              </span>
              <SettingToggle path="notifications.partner_offers" on={a.set("notifications.partner_offers", false)} />
            </div>
          </div>
        </div>
        <div className="col g8">
          <span className="lab">
            By email
          </span>
          <div className="card">
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  A weekly summary
                </span>
                <span className="mut f13">
                  Sent on Mondays
                </span>
              </span>
              <SettingToggle path="notifications.email_weekly" on={a.set("notifications.email_weekly", true)} />
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Prize receipts
                </span>
                <span className="mut f13">
                  One email for every prize you claim
                </span>
              </span>
              <SettingToggle path="notifications.email_receipts" on={a.set("notifications.email_receipts", true)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
