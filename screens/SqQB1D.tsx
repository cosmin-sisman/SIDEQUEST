import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqQB1D.dc.html (desktop, 1440)
export default function SqQB1D() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "1037px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="ftop">
        <span className="rw g12">
          <Link className="ib sm line" href="/console/quests" aria-label="Close">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </Link>
          <img className="th" src={media("235719d3ae24b5b504b9c522c182c54a.jpg")} alt="" style={{ width: "36px", height: "36px", borderRadius: "10px", objectPosition: "center" }} />
          <span className="col">
            <span className="b f14">
              The light behind the stage
            </span>
            <span className="mut f12 rw g6">
              Chain, by Lumen
              <span className="cp sm">
                Draft
              </span>
            </span>
          </span>
        </span>
        <span className="rw g24">
          <Link className="rw g8 f14 sb " href="/console/quests/new">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#f7f3ea", color: "#100c24" }}>
              1
            </span>
            Basics
          </Link>
          <Link className="rw g8 f14 sb mut" href="/console/quests/new/steps">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
              2
            </span>
            Steps and proofs
          </Link>
          <Link className="rw g8 f14 sb mut" href="/console/quests/new/rewards">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
              3
            </span>
            Rewards
          </Link>
          <Link className="rw g8 f14 sb mut" href="/console/quests/new/rules">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
              4
            </span>
            Rules
          </Link>
          <Link className="rw g8 f14 sb mut" href="/console/quests/new/review">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
              5
            </span>
            Review
          </Link>
        </span>
        <span className="rw g12">
          <span className="mut f13 sb rw g6">
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3ddc84" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            Saved
          </span>
          <Link className="bt md" href="/console/quests/new/steps">
            Continue to steps and proofs
          </Link>
        </span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "288px minmax(0,1fr) 300px", gap: "32px", alignItems: "start", padding: "32px 36px 56px" }}>
        <div className="col g16">
          <div className="card col g2" style={{ padding: "8px" }}>
            <Link className="rw g12" href="/console/quests/new" style={{ padding: "11px 12px", borderRadius: "14px", background: "#262050" }}>
              <span className="it" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#f7f3ea", color: "#100c24" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">
                  Form
                </span>
                <span className="mut f12">
                  Chain, 5 steps in order
                </span>
              </span>
            </Link>
            <Link className="rw g12" href="/console/quests/new/steps" style={{ padding: "11px 12px", borderRadius: "14px" }}>
              <span className="it" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#262050", color: "#a9a3c9" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="6" cy="18" r="2.500" />
                  <circle cx="18" cy="6" r="2.500" />
                  <path d="M8.500 18H14a3.500 3.500 0 0 0 0-7h-4a3.500 3.500 0 0 1 0-7h5.500" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">
                  Steps
                </span>
                <span className="mut f12">
                  Photo clue, tap, live moment, video, post
                </span>
              </span>
            </Link>
            <Link className="rw g12" href="/console/quests/new/rewards" style={{ padding: "11px 12px", borderRadius: "14px" }}>
              <span className="it" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#262050", color: "#a9a3c9" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">
                  Reward
                </span>
                <span className="mut f12">
                  300 XP, 150 points, a backstage tour
                </span>
              </span>
            </Link>
            <Link className="rw g12" href="/console/quests/new/rules" style={{ padding: "11px 12px", borderRadius: "14px" }}>
              <span className="it" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#262050", color: "#a9a3c9" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">
                  Rules
                </span>
                <span className="mut f12">
                  Ticket needed, once per fan
                </span>
              </span>
            </Link>
            <Link className="rw g12" href="/console/quests/new/review" style={{ padding: "11px 12px", borderRadius: "14px" }}>
              <span className="it" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#262050", color: "#a9a3c9" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 21V4M5 4h12l-2 4 2 4H5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">
                  Publish
                </span>
                <span className="mut f12">
                  Not published yet
                </span>
              </span>
            </Link>
          </div>
          <div className="card" style={{ padding: "16px" }}>
            <span className="b">
              Start from
            </span>
            <div className="col g8" style={{ marginTop: "12px" }}>
              <div className="rw g10 f14" style={{ padding: "10px 12px", borderRadius: "12px", background: "#262050" }}>
                <span className="rad on">
                  <i />
                </span>
                <span className="f1 sb">
                  A blank quest
                </span>
                <span className="mut f12" />
              </div>
              <div className="rw g10 f14" style={{ padding: "10px 12px", borderRadius: "12px", boxShadow: "inset 0 0 0 1px #3a3368" }}>
                <span className="rad">
                  <i />
                </span>
                <span className="f1 sb">
                  A template
                </span>
                <span className="mut f12">
                  12 ready
                </span>
              </div>
              <div className="rw g10 f14" style={{ padding: "10px 12px", borderRadius: "12px", boxShadow: "inset 0 0 0 1px #3a3368" }}>
                <span className="rad">
                  <i />
                </span>
                <span className="f1 sb">
                  A copy of another quest
                </span>
                <span className="mut f12" />
              </div>
            </div>
          </div>
        </div>
        <div className="col g20">
          <div className="col g6">
            <h1 className="dsp f36">
              What kind of quest is it?
            </h1>
            <p className="mut f16">
              The form decides how it plays. You can change it until the quest is live.
            </p>
          </div>
          <div className="fld">
            <span className="lab">
              Form
            </span>
            <div className="gr c5" style={{ gap: "10px" }}>
              <div className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
                <div className="rw jb">
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                  </svg>
                  <span className="rad">
                    <i />
                  </span>
                </div>
                <span className="b f15">
                  Daily
                </span>
                <span className="mut f12">
                  One a day, resets at midnight.
                </span>
              </div>
              <div className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
                <div className="rw jb">
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4cd3ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
                  </svg>
                  <span className="rad">
                    <i />
                  </span>
                </div>
                <span className="b f15">
                  Weekly
                </span>
                <span className="mut f12">
                  Monday to Sunday, progress adds up.
                </span>
              </div>
              <div className="card sel col g8" style={{ padding: "14px", borderRadius: "18px" }}>
                <div className="rw jb">
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8c6bff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="6" cy="18" r="2.500" />
                    <circle cx="18" cy="6" r="2.500" />
                    <path d="M8.500 18H14a3.500 3.500 0 0 0 0-7h-4a3.500 3.500 0 0 1 0-7h5.500" />
                  </svg>
                  <span className="rad on">
                    <i />
                  </span>
                </div>
                <span className="b f15">
                  Chain
                </span>
                <span className="mut f12">
                  Steps in order, one final prize.
                </span>
              </div>
              <div className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
                <div className="rw jb">
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffc83a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />
                  </svg>
                  <span className="rad">
                    <i />
                  </span>
                </div>
                <span className="b f15">
                  Collection
                </span>
                <span className="mut f12">
                  Any N of M, badges on the way.
                </span>
              </div>
              <div className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
                <div className="rw jb">
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff5b3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8" />
                  </svg>
                  <span className="rad">
                    <i />
                  </span>
                </div>
                <span className="b f15">
                  Season
                </span>
                <span className="mut f12">
                  A three-month pass with tiers.
                </span>
              </div>
            </div>
          </div>
          <div className="fld">
            <span className="lab">
              Name
            </span>
            <div className="inp on">
              <span className="f1">
                The light behind the stage
              </span>
            </div>
            <span className="f12 mut">
              Fans see this on the card. 26 of 40 characters.
            </span>
          </div>
          <div className="fld">
            <span className="lab">
              The story, in a line or two
            </span>
            <div className="inp area">
              <span className="f1">
                Something glows behind the Main Stage. Five steps get you close, and twenty of you get all the way in.
              </span>
            </div>
          </div>
          <div className="gr c2">
            <div className="fld">
              <span className="lab">
                Built for
              </span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M10 20v-6h4v6" />
                </svg>
                <span className="f1">
                  Lumen, light installation
                </span>
              </div>
            </div>
            <div className="fld">
              <span className="lab">
                Belongs to
              </span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8" />
                </svg>
                <span className="f1">
                  Aurora, chapter 2 of Aurora Summer
                </span>
              </div>
            </div>
          </div>
          <div className="gr c2">
            <div className="fld">
              <span className="lab">
                Opens
              </span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
                </svg>
                <span className="f1">
                  Fri 9 July, 16:00
                </span>
              </div>
            </div>
            <div className="fld">
              <span className="lab">
                Closes
              </span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
                </svg>
                <span className="f1">
                  Sun 11 July, 23:59
                </span>
              </div>
            </div>
          </div>
          <div className="fld">
            <span className="lab">
              Cover photo
            </span>
            <div className="card rw g12" style={{ padding: "10px" }}>
              <img className="th" src={media("235719d3ae24b5b504b9c522c182c54a.jpg")} alt="" style={{ width: "72px", height: "72px", borderRadius: "14px", objectPosition: "center" }} />
              <span className="col f1">
                <span className="b f14">
                  lumen-tunnel.jpg
                </span>
                <span className="mut f12">
                  Shown on the card, the quest page and the reward
                </span>
              </span>
              <button type="button" className="bt xs sec">
                Replace
              </button>
            </div>
          </div>
        </div>
        <div className="col ac g12">
          <div className="phn" style={{ width: "252px", height: "524px", borderRadius: "35px" }}>
            <div style={{ width: "390px", height: "844px", transform: "scale(0.6)", transformOrigin: "0 0", overflow: "hidden", borderRadius: "0px" }}>
              <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
                <div className="rel">
                  <div className="ph" style={{ height: "372px", borderRadius: "0" }}>
                    <img src={media("235719d3ae24b5b504b9c522c182c54a.jpg")} alt="A tunnel of glowing light tubes at night" style={{ objectPosition: "center" }} />
                  </div>
                  <div className="abs" style={{ left: "0", right: "0", top: "0" }}>
                    <div className="mhd" style={{  }}>
                      <Link className="ib glass" href="/event" aria-label="Back">
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M15 5l-7 7 7 7" />
                        </svg>
                      </Link>
                      <span className="cp glass mono">
                        2 of 5
                      </span>
                    </div>
                  </div>
                </div>
                <div className="rel col g16" style={{ marginTop: "-44px", background: "#100c24", borderRadius: "30px 30px 0 0", padding: "24px 24px 0" }}>
                  <div className="col g8">
                    <div className="rw g8">
                      <span className="cp ">
                        <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#8c6bff", display: "block" }} />
                        Chain
                      </span>
                      <span className="cp">
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                          <circle cx="12" cy="10" r="2.5" />
                        </svg>
                        At Aurora
                      </span>
                      <span className="cp">
                        by Lumen
                      </span>
                    </div>
                    <h1 className="dsp f32">
                      The light behind the stage
                    </h1>
                    <p className="mut f16">
                      Five steps, in order. Finish before the festival closes.
                    </p>
                  </div>
                  <div className="rw g12">
                    <div className="f1">
                      <div className="rw" style={{ gap: "5px" }}>
                        <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#d4ff3a" }} />
                        <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#d4ff3a" }} />
                        <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
                        <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
                        <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
                      </div>
                    </div>
                    <span className="mono lime">
                      2/5
                    </span>
                  </div>
                  <div>
                    <div className="stp done">
                      <span className="ln" />
                      <span className="stn done">
                        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                      </span>
                      <Link className="card f1 rw g12" href="/proof/clue" style={{ padding: "12px 14px", borderRadius: "18px" }}>
                        <span className="col f1 g2">
                          <span className="b">
                            Find the place in the photo
                          </span>
                          <span className="mut f13 rw g6">
                            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6" />
                              <circle cx="8.500" cy="9.500" r="1.500" />
                            </svg>
                            Photo clue
                          </span>
                          <span className="f13 sb mut">
                            Found at 20:14
                          </span>
                        </span>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                    <div className="stp done">
                      <span className="ln" />
                      <span className="stn done">
                        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                      </span>
                      <Link className="card f1 rw g12" href="/proof/nfc" style={{ padding: "12px 14px", borderRadius: "18px" }}>
                        <span className="col f1 g2">
                          <span className="b">
                            Tap the post at Lumen
                          </span>
                          <span className="mut f13 rw g6">
                            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M6 8.500a6 6 0 0 1 0 7M10 6a10 10 0 0 1 0 12M14 4a14 14 0 0 1 0 16" />
                            </svg>
                            NFC tap
                          </span>
                          <span className="f13 sb mut">
                            Tapped at 20:31
                          </span>
                        </span>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                    <div className="stp">
                      <span className="ln" />
                      <span className="stn now">
                        3
                      </span>
                      <Link className="card sel f1 rw g12" href="/proof/live" style={{ padding: "12px 14px", borderRadius: "18px" }}>
                        <span className="col f1 g2">
                          <span className="b">
                            Be there when Lumen goes dark
                          </span>
                          <span className="mut f13 rw g6">
                            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                            </svg>
                            Live moment, 23:00 sharp
                          </span>
                          <span className="f13 sb lime">
                            Starts in 01:16:22
                          </span>
                        </span>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                    <div className="stp">
                      <span className="ln" />
                      <span className="stn">
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                        </svg>
                      </span>
                      <Link className="card f1 rw g12" href="/proof/video" style={{ padding: "12px 14px", borderRadius: "18px", opacity: ".55" }}>
                        <span className="col f1 g2">
                          <span className="b">
                            Film ten seconds of the light
                          </span>
                          <span className="mut f13 rw g6">
                            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M3 6h13v12H3zM16 10l5-3v10l-5-3" />
                            </svg>
                            Video check by AI
                          </span>
                        </span>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                    <div className="stp">
                      <span className="ln" />
                      <span className="stn">
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                        </svg>
                      </span>
                      <Link className="card f1 rw g12" href="/proof/post" style={{ padding: "12px 14px", borderRadius: "18px", opacity: ".55" }}>
                        <span className="col f1 g2">
                          <span className="b">
                            Post it with #LumenAurora
                          </span>
                          <span className="mut f13 rw g6">
                            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6" />
                            </svg>
                            Public post
                          </span>
                        </span>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                  <div className="card hid">
                    <div className="ph" style={{ height: "130px", borderRadius: "0" }}>
                      <img src={media("8894da374aa0da72cec886a908c3efe9.jpg")} alt="Flight cases and a guitar in the wings of a stage" style={{ objectPosition: "center" }} />
                      <div className="scr" />
                      <span className="cp lime" style={{ position: "absolute", left: "12px", top: "12px" }}>
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                        </svg>
                        Final prize
                      </span>
                      <span className="cp glass mono" style={{ position: "absolute", right: "12px", top: "12px" }}>
                        14 of 20 left
                      </span>
                    </div>
                    <div className="col g10" style={{ padding: "14px 16px 16px" }}>
                      <div className="rw jb">
                        <span className="dsp f22">
                          A backstage tour
                        </span>
                        <span className="mono lime f14">
                          +300 XP
                        </span>
                      </div>
                      <span className="mut f13">
                        For the first 20 fans who finish. After that, 150 points instead.
                      </span>
                      <div className="pb" style={{ height: "6px", background: "#262050" }}>
                        <i style={{ width: "30%", background: "#ffc83a" }} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mfoot">
                  <Link className="bt grow" href="/proof/live">
                    Go to step 3
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <span className="mut f13 tc">
            Live preview, as a fan sees it
          </span>
          <div className="sg sm">
            <span className="on">
              Phone
            </span>
            <span>
              Desktop
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
