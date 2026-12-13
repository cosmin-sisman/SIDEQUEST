// Places and zones (mobile). Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqCPlacesM() {
  return (
    <div className="sqa sqm" style={{ overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px", "--h": "1353px" } as CSSProperties}>
      <div className="cmtop">
        <img className="th" src="/full/efc9028b23b228ad7b7f5589abdc6095.jpg" alt="" style={{ width: "36px", height: "36px", borderRadius: "11px", objectPosition: "center 80%" }} />
        <div className="col f1">
          <span className="dsp f20 el">{"Places"}</span>
          <span className="mut f12 el">{"8 places, 11 tap posts"}</span>
        </div>
        <button type="button" className="ib sm line" aria-label="Alerts">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
          </svg>
        </button>
      </div>
      <div className="col g16" style={{ padding: "16px" }}>
        <div className="rel hid" style={{ height: "280px", borderRadius: "22px", border: "1px solid #3a3368" }}>
          <svg aria-hidden="true" viewBox="0 0 358 280" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}>
            <rect width="358" height="280" fill="#151031" />
            <path d="M-10 84 C107 73 179 140 368 129" stroke="#221c47" strokeWidth="11" fill="none" />
            <path d="M129 -10 C143 112 107 196 150 290" stroke="#221c47" strokeWidth="9" fill="none" />
            <path d="M-10 218 C143 196 251 252 368 207" stroke="#1d1840" strokeWidth="6" fill="none" />
            <path d="M265 84 C251 154 286 224 258 290" stroke="#1d1840" strokeWidth="6" fill="none" />
            <ellipse cx="85.92" cy="75.60000000000001" rx="53.699999999999996" ry="36.4" fill="#ff5a5a" fillOpacity="0.16" stroke="#ff5a5a" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(0 85.92 75.60000000000001)" />
            <ellipse cx="236.28" cy="56.0" rx="39.38" ry="28.0" fill="#ffb020" fillOpacity="0.16" stroke="#ffb020" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(0 236.28 56.0)" />
            <ellipse cx="297.14" cy="156.8" rx="35.800000000000004" ry="30.8" fill="#3ddc84" fillOpacity="0.16" stroke="#3ddc84" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(0 297.14 156.8)" />
            <ellipse cx="200.48000000000002" cy="204.4" rx="46.54" ry="30.8" fill="#3ddc84" fillOpacity="0.16" stroke="#3ddc84" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(0 200.48000000000002 204.4)" />
            <ellipse cx="118.14" cy="184.8" rx="35.800000000000004" ry="25.2" fill="#ffb020" fillOpacity="0.16" stroke="#ffb020" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(0 118.14 184.8)" />
            <ellipse cx="179.0" cy="117.6" rx="21.48" ry="19.6" fill="#8c6bff" fillOpacity="0.16" stroke="#8c6bff" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(0 179.0 117.6)" />
            <ellipse cx="32.22" cy="224.0" rx="21.48" ry="19.6" fill="#3ddc84" fillOpacity="0.16" stroke="#3ddc84" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(0 32.22 224.0)" />
          </svg>
          <span className="col ac g2 tc" style={{ position: "absolute", left: "24%", top: "27%", transform: "translate(-50%,-50%)" }}>
            <span className="b f13 nw">{"Main Stage"}</span>
          </span>
          <span className="col ac g2 tc" style={{ position: "absolute", left: "66%", top: "20%", transform: "translate(-50%,-50%)" }}>
            <span className="b f13 nw">{"Small Stage"}</span>
          </span>
          <span className="col ac g2 tc" style={{ position: "absolute", left: "83%", top: "56%", transform: "translate(-50%,-50%)" }}>
            <span className="b f13 nw">{"Forest Stage"}</span>
          </span>
          <span className="col ac g2 tc" style={{ position: "absolute", left: "56%", top: "73%", transform: "translate(-50%,-50%)" }}>
            <span className="b f13 nw">{"Lake Stage"}</span>
          </span>
          <span className="col ac g2 tc" style={{ position: "absolute", left: "33%", top: "66%", transform: "translate(-50%,-50%)" }}>
            <span className="b f13 nw">{"Food court"}</span>
          </span>
          <span className="col ac g2 tc" style={{ position: "absolute", left: "50%", top: "42%", transform: "translate(-50%,-50%)" }}>
            <span className="b f13 nw">{"Lumen"}</span>
          </span>
          <span className="col ac g2 tc" style={{ position: "absolute", left: "9%", top: "80%", transform: "translate(-50%,-50%)" }}>
            <span className="b f13 nw">{"Gate"}</span>
          </span>
          <span className="cp glass" style={{ position: "absolute", left: "12px", top: "12px" }}>
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4" />
            </svg>
            {"Drag a zone to resize it"}
          </span>
          <div className="col g8" style={{ position: "absolute", right: "12px", top: "12px" }}>
            <button type="button" className="ib glass sm" aria-label="Zoom in">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
            <button type="button" className="ib glass sm" aria-label="Zoom out">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
              </svg>
            </button>
          </div>
        </div>
        <div className="col g10">
          <div className="mcard">
            <div className="b">
              <span className="rw g10">
                <span className="col">
                  <span className="b">{"Main Stage"}</span>
                  <span className="mut f12">{"Stage"}</span>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Check-in"}</span>
              <span className="sb">{"Tap post"}</span>
            </div>
            <div className="kv">
              <span className="mut">{"Zone radius"}</span>
              <span className="sb">{"80 m"}</span>
            </div>
            <div className="kv">
              <span className="mut">{"Status"}</span>
              <span className="sb">
                <span className="rw g6 f13 ok">
                  <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "currentColor", display: "block" }} />
                  {"4 posts online"}
                </span>
              </span>
            </div>
          </div>
          <div className="mcard">
            <div className="b">
              <span className="rw g10">
                <span className="col">
                  <span className="b">{"Small Stage"}</span>
                  <span className="mut f12">{"Stage"}</span>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Check-in"}</span>
              <span className="sb">{"Tap post"}</span>
            </div>
            <div className="kv">
              <span className="mut">{"Zone radius"}</span>
              <span className="sb">{"50 m"}</span>
            </div>
            <div className="kv">
              <span className="mut">{"Status"}</span>
              <span className="sb">
                <span className="rw g6 f13 ok">
                  <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "currentColor", display: "block" }} />
                  {"2 posts online"}
                </span>
              </span>
            </div>
          </div>
          <div className="mcard">
            <div className="b">
              <span className="rw g10">
                <span className="col">
                  <span className="b">{"Forest Stage"}</span>
                  <span className="mut f12">{"Stage"}</span>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Check-in"}</span>
              <span className="sb">{"Tap post"}</span>
            </div>
            <div className="kv">
              <span className="mut">{"Zone radius"}</span>
              <span className="sb">{"50 m"}</span>
            </div>
            <div className="kv">
              <span className="mut">{"Status"}</span>
              <span className="sb">
                <span className="rw g6 f13 busy">
                  <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "currentColor", display: "block" }} />
                  {"1 post at 14% battery"}
                </span>
              </span>
            </div>
          </div>
          <div className="mcard">
            <div className="b">
              <span className="rw g10">
                <span className="col">
                  <span className="b">{"Lake Stage"}</span>
                  <span className="mut f12">{"Stage"}</span>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Check-in"}</span>
              <span className="sb">{"Tap post"}</span>
            </div>
            <div className="kv">
              <span className="mut">{"Zone radius"}</span>
              <span className="sb">{"60 m"}</span>
            </div>
            <div className="kv">
              <span className="mut">{"Status"}</span>
              <span className="sb">
                <span className="rw g6 f13 ok">
                  <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "currentColor", display: "block" }} />
                  {"2 posts online"}
                </span>
              </span>
            </div>
          </div>
          <div className="mcard">
            <div className="b">
              <span className="rw g10">
                <span className="col">
                  <span className="b">{"Lumen"}</span>
                  <span className="mut f12">{"Installation"}</span>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">{"Check-in"}</span>
              <span className="sb">{"Tap post and zone"}</span>
            </div>
            <div className="kv">
              <span className="mut">{"Zone radius"}</span>
              <span className="sb">{"80 m"}</span>
            </div>
            <div className="kv">
              <span className="mut">{"Status"}</span>
              <span className="sb">
                <span className="rw g6 f13 ok">
                  <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "currentColor", display: "block" }} />
                  {"Opens 22:30"}
                </span>
              </span>
            </div>
          </div>
        </div>
        <button type="button" className="bt full md">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
          {"Add a place"}
        </button>
      </div>
      <nav className="tabbar" aria-label="Main">
        <A to="SqCOverviewM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
          </svg>
          <span>{"Overview"}</span>
        </A>
        <A to="SqCLiveM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12h4l3-7 4 14 3-7h6" />
          </svg>
          <span>{"Live"}</span>
        </A>
        <A to="SqCQuestsM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M15.500 8.500l-2 5-5 2 2-5z" />
          </svg>
          <span>{"Quests"}</span>
        </A>
        <A to="SqCModerationM" className="tab">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          <span>{"Review"}</span>
        </A>
        <A to="SqCTeamM" className="tab on">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          <span>{"More"}</span>
        </A>
      </nav>
    </div>
  )
}
