// Design: design-ref/SqFeedbackD.dc.html (desktop, 1440)
export default function SqFeedbackD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "700px", background: "#100c24", color: "#f7f3ea" }}>
      <div style={{ padding: "40px 48px" }}>
        <div className="rw g12" style={{ marginBottom: "28px" }}>
          <span className="rw g10">
            <span className="it" style={{ width: "32px", height: "32px", borderRadius: "9px", background: "#d4ff3a" }}>
              <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
              </svg>
            </span>
            <span className="dsp" style={{ fontSize: "20px", color: "#f7f3ea" }}>
              sidequest
            </span>
          </span>
          <span className="mut f15">
            Toasts, dialogs and sheets
          </span>
        </div>
        <div className="gr c3" style={{ gap: "32px", alignItems: "start" }}>
          <div className="col g24">
            <div className="col g10">
              <span className="lab">
                Toasts
              </span>
              <div className="col g10">
                <div className="rw g10" style={{ padding: "12px 16px", borderRadius: "16px", background: "#262050", boxShadow: "0 12px 30px rgba(0,0,0,.4)" }}>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3ddc84" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  <span className="f1 f14 sb">
                    Saved changes
                  </span>
                </div>
                <div className="rw g10" style={{ padding: "12px 16px", borderRadius: "16px", background: "#262050", boxShadow: "0 12px 30px rgba(0,0,0,.4)" }}>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f7f3ea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 12" />
                  </svg>
                  <span className="f1 f14 sb">
                    Quest removed from your list
                  </span>
                  <span className="b lime f14 u">
                    Undo
                  </span>
                </div>
                <div className="rw g10" style={{ padding: "12px 16px", borderRadius: "16px", background: "#262050", boxShadow: "0 12px 30px rgba(0,0,0,.4)" }}>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffb020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 3l18 18M5 12.500a10 10 0 0 1 3.500-2.300M19 12.500a10 10 0 0 0-5-2.900M8.500 16a5 5 0 0 1 7 0M12 19.500v.5" />
                  </svg>
                  <span className="f1 f14 sb">
                    Could not send. We will retry.
                  </span>
                  <span className="b lime f14 u">
                    Retry
                  </span>
                </div>
                <div className="rw g10" style={{ padding: "12px 16px", borderRadius: "16px", background: "#262050", boxShadow: "0 12px 30px rgba(0,0,0,.4)" }}>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff5a5a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3l10 17H2zM12 10v4M12 17v.5" />
                  </svg>
                  <span className="f1 f14 sb">
                    That code is not valid here
                  </span>
                </div>
              </div>
            </div>
            <div className="col g10">
              <span className="lab">
                Inline messages
              </span>
              <div className="col g10">
                <div className="fld">
                  <span className="lab">
                    Receipt code
                  </span>
                  <div className="inp err">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" />
                    </svg>
                    <span className="f1">
                      MAR-22
                    </span>
                  </div>
                  <span className="f12 mut">
                    <span className="bad">
                      This code was already used today.
                    </span>
                  </span>
                </div>
                <div className="card rw g10" style={{ padding: "12px 14px", background: "rgba(61,220,132,.08)", borderColor: "rgba(61,220,132,.4)" }}>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3ddc84" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  <span className="f1 f14">
                    Your photo is in. We will tell you in about a minute.
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="col g24">
            <div className="col g10">
              <span className="lab">
                Confirm dialog
              </span>
              <div className="modal" style={{ padding: "24px", borderRadius: "26px" }}>
                <h2 className="dsp f24">
                  Leave this quest?
                </h2>
                <p className="mut f15" style={{ marginTop: "8px" }}>
                  You keep step 1 and 2. The backstage tour is held for you until 23:30.
                </p>
                <div className="rw g10" style={{ marginTop: "18px" }}>
                  <button type="button" className="bt grow md">
                    Keep going
                  </button>
                  <button type="button" className="bt sec md">
                    Leave quest
                  </button>
                </div>
              </div>
            </div>
            <div className="col g10">
              <span className="lab">
                Permission prompt
              </span>
              <div className="modal" style={{ padding: "24px", borderRadius: "26px" }}>
                <div className="rw g12">
                  <span className="it" style={{ width: "48px", height: "48px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                      <circle cx="12" cy="13" r="3.5" />
                    </svg>
                  </span>
                  <span className="col f1">
                    <span className="dsp f20">
                      Use the camera?
                    </span>
                    <span className="mut f13">
                      Only to take the proof photo for this quest.
                    </span>
                  </span>
                </div>
                <div className="rw g10" style={{ marginTop: "18px" }}>
                  <button type="button" className="bt grow md">
                    Allow
                  </button>
                  <button type="button" className="bt sec md">
                    Not now
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="col g24">
            <div className="col g10">
              <span className="lab">
                Bottom sheet
              </span>
              <div className="card" style={{ padding: "12px 20px 20px", borderRadius: "26px" }}>
                <span className="grab" />
                <span className="b f16">
                  Share your recap
                </span>
                <div className="rw jb" style={{ marginTop: "14px" }}>
                  <span className="col ac g6">
                    <button type="button" className="ib lg" aria-label="Copy link">
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M8 8h12v12H8zM16 8V4H4v12h4" />
                      </svg>
                    </button>
                    <span className="f12 mut">
                      Copy link
                    </span>
                  </span>
                  <span className="col ac g6">
                    <button type="button" className="ib lg" aria-label="Message">
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 5h16v11H9l-5 4z" />
                      </svg>
                    </button>
                    <span className="f12 mut">
                      Message
                    </span>
                  </span>
                  <span className="col ac g6">
                    <button type="button" className="ib lg" aria-label="Save">
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
                      </svg>
                    </button>
                    <span className="f12 mut">
                      Save
                    </span>
                  </span>
                  <span className="col ac g6">
                    <button type="button" className="ib lg" aria-label="More">
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="5" cy="12" r="1.500" />
                        <circle cx="12" cy="12" r="1.500" />
                        <circle cx="19" cy="12" r="1.500" />
                      </svg>
                    </button>
                    <span className="f12 mut">
                      More
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
