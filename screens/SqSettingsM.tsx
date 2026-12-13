import Link from "next/link";

import type { Account } from "@/features/auth/queries";
import { SettingToggle } from "@/features/auth/ui";
import { SettingChoice } from "@/features/auth/client";
import { setSetting } from "@/features/auth/actions";
// Design: design-ref/SqSettingsM.dc.html (phone, 390)
export default function SqSettingsM({ a }: { a: Account }) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "1269px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "36px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/profile" aria-label="Back">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <span className="b f16">
          Settings
        </span>
        <span style={{ width: "44px" }} />
      </div>
      <div className="px col g16" style={{ paddingTop: "20px" }}>
        <div className="col g8">
          <span className="lab">
            Account
          </span>
          <div className="card">
            <Link className="lr" href="/settings/profile">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4.500 20.500c1-4 4-6 7.500-6s6.500 2 7.500 6" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Edit profile
                </span>
                <span className="mut f13">
                  {[a.firstName, a.city].filter(Boolean).join(", ")}
                </span>
              </span>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link className="lr" href="/settings/notifications">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ffc83a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Notifications
                </span>
                <span className="mut f13">
                  {a.notifSummary}
                </span>
              </span>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link className="lr" href="/settings/accounts">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Connected accounts
                </span>
                <span className="mut f13">
                  {`${a.connectedCount} connected`}
                </span>
              </span>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link className="lr" href="/settings/privacy">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#8c6bff" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Privacy and data
                </span>
              </span>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link className="lr" href="/help">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ff5b3a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.400-1 1-1 1.700M12 17v.5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Help
                </span>
              </span>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
        <div className="col g8">
          <span className="lab">
            General
          </span>
          <div className="card">
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c3 3.500 3 14.500 0 18M12 3c-3 3.500-3 14.500 0 18" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Language
                </span>
              </span>
              <SettingChoice action={setSetting} path="general.language" value={a.set("general.language", "English")} options={["English", "Romanian"]} />
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#8c6bff" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 14.500A8 8 0 1 1 9.500 4a6.500 6.500 0 0 0 10.500 10.500z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Appearance
                </span>
              </span>
              <SettingChoice action={setSetting} path="general.appearance" value={a.set("general.appearance", "Night")} options={["Night", "Day"]} />
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="13" cy="4" r="2" />
                  <path d="M9 21l2-6 3 3v3M7 12l3-4 4 1 2 4M11 15l-1-5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Distance
                </span>
              </span>
              <SettingChoice action={setSetting} path="general.distance" value={a.set("general.distance", "Kilometres")} options={["Kilometres", "Miles"]} />
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Sound and haptics
                </span>
                <span className="mut f13">
                  A tap when a quest is confirmed
                </span>
              </span>
              <SettingToggle path="general.sound" on={a.set("general.sound", true)} />
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 3l18 18M5 12.500a10 10 0 0 1 3.500-2.300M19 12.500a10 10 0 0 0-5-2.900M8.500 16a5 5 0 0 1 7 0M12 19.500v.5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Save data
                </span>
                <span className="mut f13">
                  Smaller photos on mobile data
                </span>
              </span>
              <SettingToggle path="general.save_data" on={a.set("general.save_data", false)} />
            </div>
          </div>
        </div>
        <div className="col g8">
          <span className="lab">
            About
          </span>
          <div className="card">
            <Link className="lr" href="/help">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 11v6M12 7.500v.5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Fair play rules
                </span>
              </span>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Terms and privacy policy
                </span>
              </span>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <div className="lr">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b">
                  Version
                </span>
              </span>
              <span className="mono f13 mut">
                {a.version}
              </span>
            </div>
          </div>
        </div>
        <div className="card">
          <Link className="lr" href="/logout">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 4H5v16h5M15 8l4 4-4 4M9 12h10" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">
                Log out
              </span>
            </span>
          </Link>
          <Link className="lr" href="/settings/delete">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ff5a5a" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />
              </svg>
            </span>
            <span className="col f1">
              <span className="b">
                <span className="bad">
                  Delete account
                </span>
              </span>
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
