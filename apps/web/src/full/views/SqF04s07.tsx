// Flow 4, step 7: The 22 proofs. Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.
import type { CSSProperties } from 'react'
import { A } from '../link'

export default function SqF04s07() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", background: "#100c24", color: "#f7f3ea", "--h": "1429px" } as CSSProperties}>
      <div className="ftop">
        <span className="rw g12">
          <A to="SqF04s06" className="ib sm line" aria-label="Back">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </A>
          <span className="col">
            <span className="b f16">{"Proof library"}</span>
            <span className="mut f12">{"22 ways to prove a step. Pick one for step 3."}</span>
          </span>
        </span>
        <span />
        <span className="rw g12">
          <A to="SqF04s08" className="bt md">{"Use live moment"}</A>
        </span>
      </div>
      <div className="col g24" style={{ padding: "28px 36px 56px" }}>
        <div className="rw g10 wr">
          <div className="fld">
            <div className="inp md pill">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16 16l4.5 4.5" />
              </svg>
              <input className="f1 sq-field" placeholder={"Search 22 proofs"} type="text" autoComplete="off" />
            </div>
          </div>
          <span className="cp lg on">{"All 22"}</span>
          <span className="cp lg sur">{"Needs a place"}</span>
          <span className="cp lg sur">{"Needs a connected account"}</span>
          <span className="cp lg sur">{"Works offline"}</span>
        </div>
        <div className="col g10">
          <div className="rw g8">
            <i style={{ width: "9px", height: "9px", borderRadius: "9px", background: "#4cd3ff", display: "block" }} />
            <span className="b f15">{"Be there"}</span>
            <span className="mut f13">{"5"}</span>
          </div>
          <div className="gr c5" style={{ gap: "10px" }}>
            <A to="SqPQrD" className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#4cd3ff", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
                  </svg>
                </span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Scan a code"}</span>
                <span className="mono f11 mut">{"qr_scan"}</span>
              </span>
              <span className="mut f13">{"A code on a counter or a poster. It rotates."}</span>
            </A>
            <A to="SqPGpsD" className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#4cd3ff", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="8" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Stay in a zone"}</span>
                <span className="mono f11 mut">{"gps_geofence"}</span>
              </span>
              <span className="mut f13">{"Inside a circle on the map for a set time."}</span>
            </A>
            <A to="SqPNfcD" className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#4cd3ff", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 8.500a6 6 0 0 1 0 7M10 6a10 10 0 0 1 0 12M14 4a14 14 0 0 1 0 16" />
                  </svg>
                </span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Tap a post"}</span>
                <span className="mono f11 mut">{"nfc_tap"}</span>
              </span>
              <span className="mut f13">{"A signed tag and a tap of the phone."}</span>
            </A>
            <A to="SqPCrewD" className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#4cd3ff", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4.500 20.500c1-4 4-6 7.500-6s6.500 2 7.500 6" />
                  </svg>
                </span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Crew scan"}</span>
                <span className="mono f11 mut">{"crew_scan"}</span>
              </span>
              <span className="mut f13">{"A crew member scans the fan."}</span>
            </A>
            <A to="SqPTicketD" className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#4cd3ff", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8a2 2 0 0 0 0 4v5h18v-5a2 2 0 0 1 0-4V5H3zM14 5v12" />
                  </svg>
                </span>
                <span className="cp sm busy">{"Simulated in the demo"}</span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Ticket"}</span>
                <span className="mono f11 mut">{"ticket_scan"}</span>
              </span>
              <span className="mut f13">{"Links a ticket to the account."}</span>
            </A>
          </div>
        </div>
        <div className="col g10">
          <div className="rw g8">
            <i style={{ width: "9px", height: "9px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
            <span className="b f15">{"Show it"}</span>
            <span className="mut f13">{"4"}</span>
          </div>
          <div className="gr c5" style={{ gap: "10px" }}>
            <A to="SqPPhotoD" className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#d4ff3a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                    <circle cx="12" cy="13" r="3.5" />
                  </svg>
                </span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Photo check"}</span>
                <span className="mono f11 mut">{"photo_ai"}</span>
              </span>
              <span className="mut f13">{"A live photo, checked against what you ask for."}</span>
            </A>
            <A to="SqPVideoD" className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#d4ff3a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 6h13v12H3zM16 10l5-3v10l-5-3" />
                  </svg>
                </span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Video check"}</span>
                <span className="mono f11 mut">{"video_ai"}</span>
              </span>
              <span className="mut f13">{"Ten seconds, recorded in the app."}</span>
            </A>
            <A to="SqPPostD" className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#d4ff3a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6" />
                  </svg>
                </span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Public post"}</span>
                <span className="mono f11 mut">{"ugc_post"}</span>
              </span>
              <span className="mut f13">{"A tagged post that stays up."}</span>
            </A>
            <A to="SqPAudioD" className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#d4ff3a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3" />
                  </svg>
                </span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Audio match"}</span>
                <span className="mono f11 mut">{"audio_match"}</span>
              </span>
              <span className="mut f13">{"The phone recognises the live set."}</span>
            </A>
          </div>
        </div>
        <div className="col g10">
          <div className="rw g8">
            <i style={{ width: "9px", height: "9px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
            <span className="b f15">{"Know it"}</span>
            <span className="mut f13">{"3"}</span>
          </div>
          <div className="gr c5" style={{ gap: "10px" }}>
            <A to="SqPQuizD" className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#8c6bff", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 5h16v11H9l-5 4z" />
                    <path d="M10 9a2 2 0 1 1 2.800 1.800c-.500.300-.800.700-.800 1.200M12 14v.3" />
                  </svg>
                </span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Timed quiz"}</span>
                <span className="mono f11 mut">{"timed_quiz"}</span>
              </span>
              <span className="mut f13">{"A few questions against the clock."}</span>
            </A>
            <A to="SqPClueD" className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#8c6bff", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6" />
                    <circle cx="8.500" cy="9.500" r="1.500" />
                  </svg>
                </span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Photo clue"}</span>
                <span className="mono f11 mut">{"photo_clue"}</span>
              </span>
              <span className="mut f13">{"Find the place from a cropped photo."}</span>
            </A>
            <A to="SqPCodeD" className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#8c6bff", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="8" cy="15" r="4" />
                    <path d="M11 12l9-9M16 7l3 3M14 9l2 2" />
                  </svg>
                </span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Hidden code"}</span>
                <span className="mono f11 mut">{"hidden_code"}</span>
              </span>
              <span className="mut f13">{"Under a cap, on a receipt, on a wall."}</span>
            </A>
          </div>
        </div>
        <div className="col g10">
          <div className="rw g8">
            <i style={{ width: "9px", height: "9px", borderRadius: "9px", background: "#ff5b3a", display: "block" }} />
            <span className="b f15">{"Right now"}</span>
            <span className="mut f13">{"3"}</span>
          </div>
          <div className="gr c5" style={{ gap: "10px" }}>
            <A to="SqPLiveD" className="card sel col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#ff5b3a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                  </svg>
                </span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Live moment"}</span>
                <span className="mono f11 mut">{"live_moment"}</span>
              </span>
              <span className="mut f13">{"A short window, everyone at once."}</span>
            </A>
            <A to="SqPDropD" className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#ff5b3a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8" />
                  </svg>
                </span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Limited drop"}</span>
                <span className="mono f11 mut">{"limited_drop"}</span>
              </span>
              <span className="mut f13">{"First come, limited stock, with a fallback."}</span>
            </A>
            <A to="SqPAdaptiveD" className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#ff5b3a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 19L16 8M14 6l4 4M18 3v3M16.500 4.500h3M6 5v2M5 6h2M19 14v2M18 15h2" />
                  </svg>
                </span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Picked for the fan"}</span>
                <span className="mono f11 mut">{"adaptive_ai"}</span>
              </span>
              <span className="mut f13">{"A place this fan has not seen yet."}</span>
            </A>
          </div>
        </div>
        <div className="col g10">
          <div className="rw g8">
            <i style={{ width: "9px", height: "9px", borderRadius: "9px", background: "#ffc83a", display: "block" }} />
            <span className="b f15">{"Together"}</span>
            <span className="mut f13">{"3"}</span>
          </div>
          <div className="gr c5" style={{ gap: "10px" }}>
            <A to="SqQuestTeamD" className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#ffc83a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="8" cy="9" r="3" />
                    <circle cx="16" cy="9" r="3" />
                    <path d="M2.500 19c.600-3 2.800-4.500 5.500-4.500s4.900 1.500 5.500 4.500M13 14.800c.900-.200 1.900-.300 3-.300 2.700 0 4.900 1.500 5.500 4.500" />
                  </svg>
                </span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Team"}</span>
                <span className="mono f11 mut">{"team"}</span>
              </span>
              <span className="mut f13">{"Two to five friends finish it together."}</span>
            </A>
            <A to="SqPMeetD" className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#ffc83a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 11l4-4 4 2 3-2 7 4-3 6-3-1-2 2-3-1-2 1-3-3z" />
                    <path d="M11 9l3 3" />
                  </svg>
                </span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Meet someone"}</span>
                <span className="mono f11 mut">{"meet_someone"}</span>
              </span>
              <span className="mut f13">{"Two phones scan each other."}</span>
            </A>
            <A to="SqPFriendD" className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#ffc83a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="8" r="3.5" />
                    <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
                  </svg>
                </span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Friend challenge"}</span>
                <span className="mono f11 mut">{"friend_challenge"}</span>
              </span>
              <span className="mut f13">{"An invite both sides must finish."}</span>
            </A>
          </div>
        </div>
        <div className="col g10">
          <div className="rw g8">
            <i style={{ width: "9px", height: "9px", borderRadius: "9px", background: "#3ddc84", display: "block" }} />
            <span className="b f15">{"Over time"}</span>
            <span className="mut f13">{"4"}</span>
          </div>
          <div className="gr c5" style={{ gap: "10px" }}>
            <A to="SqPListenD" className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#3ddc84", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H4zM17 14h3v6h-3z" />
                  </svg>
                </span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Listening"}</span>
                <span className="mono f11 mut">{"listening"}</span>
              </span>
              <span className="mut f13">{"Minutes from a music account."}</span>
            </A>
            <A to="SqPMoveD" className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#3ddc84", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="13" cy="4" r="2" />
                    <path d="M9 21l2-6 3 3v3M7 12l3-4 4 1 2 4M11 15l-1-5" />
                  </svg>
                </span>
                <span className="cp sm busy">{"Simulated in the demo"}</span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Movement"}</span>
                <span className="mono f11 mut">{"movement"}</span>
              </span>
              <span className="mut f13">{"Kilometres from an activity tracker."}</span>
            </A>
            <A to="SqPPayD" className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#3ddc84", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 6h18v12H3zM3 10h18M7 15h4" />
                  </svg>
                </span>
                <span className="cp sm busy">{"Simulated in the demo"}</span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Partner payment"}</span>
                <span className="mono f11 mut">{"partner_payment"}</span>
              </span>
              <span className="mut f13">{"A purchase at a partner."}</span>
            </A>
            <A to="SqStreakD" className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <span className="it" style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#3ddc84", color: "#100c24" }}>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
                  </svg>
                </span>
              </div>
              <span className="col g2">
                <span className="b f15">{"Streak"}</span>
                <span className="mono f11 mut">{"streak"}</span>
              </span>
              <span className="mut f13">{"Days in a row, with freezes."}</span>
            </A>
          </div>
        </div>
      </div>
    </div>
  )
}
