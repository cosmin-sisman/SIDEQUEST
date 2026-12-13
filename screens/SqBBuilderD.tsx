import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqBBuilderD.dc.html (desktop, 1440)
export default function SqBBuilderD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "1063px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="ftop">
        <span className="rw g12">
          <Link className="ib sm line" href="/brand" aria-label="Close">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </Link>
          <span className="it dsp f16" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#ff5b3a", color: "#100c24" }}>
            b
          </span>
          <span className="col">
            <span className="b f14">
              New Brisa quest
            </span>
            <span className="mut f12">
              Template: live moment at a stage
            </span>
          </span>
        </span>
        <span className="rw g24">
          <span className="rw g8 f14 sb ">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
              <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            Template
          </span>
          <span className="rw g8 f14 sb ">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#f7f3ea", color: "#100c24" }}>
              2
            </span>
            Details and prize
          </span>
          <span className="rw g8 f14 sb mut">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
              3
            </span>
            Send for approval
          </span>
        </span>
        <span className="rw g12">
          <span className="mut f13 sb rw g6">
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3ddc84" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            Saved
          </span>
          <Link className="bt md" href="/brand">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 3L3 10l7 3 3 7zM10 13l5-5" />
            </svg>
            Send to the organizer
          </Link>
        </span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "288px minmax(0,1fr) 300px", gap: "32px", alignItems: "start", padding: "32px 36px 56px" }}>
        <div className="col g16">
          <div className="card" style={{ padding: "12px" }}>
            <div className="rw jb" style={{ padding: "4px 4px 10px" }}>
              <span className="b">
                Templates
              </span>
              <span className="mut f12">
                5 for partners
              </span>
            </div>
            <div className="col g8">
              <div className="rw g10" style={{ padding: "10px", borderRadius: "14px", boxShadow: "inset 0 0 0 1px #3a3368" }}>
                <span className="it" style={{ width: "34px", height: "34px", borderRadius: "10px", background: "#4cd3ff", color: "#100c24" }}>
                  <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
                  </svg>
                </span>
                <span className="col f1">
                  <span className="b f13">
                    Scan at the stand
                  </span>
                  <span className="mut f12">
                    A code on your counter.
                  </span>
                </span>
              </div>
              <div className="rw g10" style={{ padding: "10px", borderRadius: "14px", boxShadow: "inset 0 0 0 1px #3a3368" }}>
                <span className="it" style={{ width: "34px", height: "34px", borderRadius: "10px", background: "#8c6bff", color: "#100c24" }}>
                  <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="8" cy="15" r="4" />
                    <path d="M11 12l9-9M16 7l3 3M14 9l2 2" />
                  </svg>
                </span>
                <span className="col f1">
                  <span className="b f13">
                    Hunt for a code
                  </span>
                  <span className="mut f12">
                    Hidden under a cap or on a cup.
                  </span>
                </span>
              </div>
              <div className="rw g10" style={{ padding: "10px", borderRadius: "14px", boxShadow: "inset 0 0 0 1px #3a3368" }}>
                <span className="it" style={{ width: "34px", height: "34px", borderRadius: "10px", background: "#ffc83a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8" />
                  </svg>
                </span>
                <span className="col f1">
                  <span className="b f13">
                    Limited drop
                  </span>
                  <span className="mut f12">
                    A small stock, first come.
                  </span>
                </span>
              </div>
              <div className="rw g10" style={{ padding: "10px", borderRadius: "14px", background: "#262050", boxShadow: "inset 0 0 0 1.5px #d4ff3a" }}>
                <span className="it" style={{ width: "34px", height: "34px", borderRadius: "10px", background: "#ff5b3a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                  </svg>
                </span>
                <span className="col f1">
                  <span className="b f13">
                    Live moment at a stage
                  </span>
                  <span className="mut f12">
                    A short window during a set.
                  </span>
                </span>
              </div>
              <div className="rw g10" style={{ padding: "10px", borderRadius: "14px", boxShadow: "inset 0 0 0 1px #3a3368" }}>
                <span className="it" style={{ width: "34px", height: "34px", borderRadius: "10px", background: "#d4ff3a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 6h18v12H3zM3 10h18M7 15h4" />
                  </svg>
                </span>
                <span className="col f1">
                  <span className="b f13">
                    Buy and get
                  </span>
                  <span className="mut f12">
                    A purchase unlocks a reward.
                  </span>
                </span>
              </div>
            </div>
          </div>
          <section className="card" style={{ padding: "16px" }}>
            <div className="rw jb g12" style={{ marginBottom: "14px" }}>
              <div className="col g2">
                <h2 className="b f16">
                  Set by the organizer
                </h2>
              </div>
            </div>
            <div className="rw jb f14" style={{ padding: "8px 0" }}>
              <span className="rw g8">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                </svg>
                XP and points
              </span>
              <span className="sb mut">
                40 XP, 25 points
              </span>
            </div>
            <div className="rw jb f14" style={{ padding: "8px 0", borderTop: "1px solid #2a2450" }}>
              <span className="rw g8">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                </svg>
                Fair play rules
              </span>
              <span className="sb mut">
                Event defaults
              </span>
            </div>
            <div className="rw jb f14" style={{ padding: "8px 0", borderTop: "1px solid #2a2450" }}>
              <span className="rw g8">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                </svg>
                Who can play
              </span>
              <span className="sb mut">
                Anyone with a ticket
              </span>
            </div>
            <div className="rw jb f14" style={{ padding: "8px 0", borderTop: "1px solid #2a2450" }}>
              <span className="rw g8">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
                </svg>
                Pushes to fans
              </span>
              <span className="sb mut">
                Sent by the organizer
              </span>
            </div>
          </section>
        </div>
        <div className="col g20">
          <div className="col g6">
            <h1 className="dsp f36">
              Fill in the details
            </h1>
            <p className="mut f16">
              Five fields and a prize. The rest is already set.
            </p>
          </div>
          <div className="fld">
            <span className="lab">
              Name
            </span>
            <div className="inp on">
              <span className="f1">
                Late show at the Lake Stage
              </span>
            </div>
          </div>
          <div className="fld">
            <span className="lab">
              What fans read
            </span>
            <div className="inp area">
              <span className="f1">
                Be at the Lake Stage when the lights drop. The first fifty leave with a can.
              </span>
            </div>
          </div>
          <div className="gr c2">
            <div className="fld">
              <span className="lab">
                Where
              </span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <span className="f1">
                  Lake Stage, within 60 m
                </span>
              </div>
              <span className="f12 mut">
                Places come from the organizer
              </span>
            </div>
            <div className="fld">
              <span className="lab">
                When
              </span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <span className="f1">
                  Tonight at 00:15, for 90 seconds
                </span>
              </div>
            </div>
          </div>
          <div className="card col g12" style={{ padding: "16px" }}>
            <div className="rw jb">
              <span className="b">
                Prize
              </span>
              <span className="mut f13">
                You bring the stock
              </span>
            </div>
            <div className="rw g12">
              <img className="th" src={media("2fbc80903338b6710bf74943e92a5fc0.jpg")} alt="" style={{ width: "64px", height: "64px", borderRadius: "14px", objectPosition: "center" }} />
              <div className="f1">
                <div className="fld">
                  <div className="inp md">
                    <span className="f1">
                      A collectible Brisa can
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="gr c2">
              <div className="fld">
                <span className="lab">
                  Stock
                </span>
                <div className="inp md">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8" />
                  </svg>
                  <span className="f1">
                    50
                  </span>
                </div>
              </div>
              <div className="fld">
                <span className="lab">
                  When it runs out
                </span>
                <div className="inp md">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 12" />
                  </svg>
                  <span className="f1">
                    25 points
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="card col g10" style={{ padding: "16px", borderColor: "#d4ff3a" }}>
            <span className="b f16">
              Send it for approval
            </span>
            <span className="mut f13">
              Northlight Events checks every partner quest. They usually answer in under an hour.
            </span>
            <Link className="bt full md" href="/brand">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 3L3 10l7 3 3 7zM10 13l5-5" />
              </svg>
              Send to the organizer
            </Link>
            <Link className="bt full md sec" href="/brand">
              Save as a draft
            </Link>
          </div>
        </div>
        <div className="col ac g12">
          <div className="phn" style={{ width: "252px", height: "524px", borderRadius: "35px" }}>
            <div style={{ width: "390px", height: "844px", transform: "scale(0.6)", transformOrigin: "0 0", overflow: "hidden", borderRadius: "0px" }}>
              <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "0px" }}>
                <img src={media("5c18b59d7037565d226a890512a7f3ce.jpg")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
                <div className="scr dk" />
                <div className="rel">
                  <div className="mhd" style={{  }}>
                    <Link className="ib glass" href="/event" aria-label="Close">
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    </Link>
                    <span className="cp glass">
                      Brisa, tonight only
                    </span>
                  </div>
                  <div className="px col g8 tc" style={{ paddingTop: "12px" }}>
                    <h1 className="dsp f30">
                      Be here when it happens
                    </h1>
                  </div>
                </div>
                <div className="col ac g6" style={{ position: "absolute", left: "0", right: "0", top: "250px" }}>
                  <span className="f15 sb" style={{ color: "#d9d4ee" }}>
                    The lights drop at the Lake Stage in
                  </span>
                  <span className="mono lime f96" style={{ lineHeight: "1" }}>
                    00:41
                  </span>
                </div>
                <div className="col g8" style={{ position: "absolute", left: "24px", right: "24px", top: "440px" }}>
                  <div className="cp glass lg st" style={{ display: "flex" }}>
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                    <span className="f1">
                      You are in the zone
                    </span>
                    <span className="mono">
                      9 m
                    </span>
                  </div>
                  <div className="cp glass lg st" style={{ display: "flex" }}>
                    <span className="rw">
                      <span style={{  }}>
                        <span className="av" aria-hidden="true" style={{ width: "22px", height: "22px", background: "#4cd3ff", fontSize: "9px", boxShadow: "0 0 0 3px #100c24" }}>
                          I
                        </span>
                      </span>
                      <span style={{ marginLeft: "-6px" }}>
                        <span className="av" aria-hidden="true" style={{ width: "22px", height: "22px", background: "#ffc83a", fontSize: "9px", boxShadow: "0 0 0 3px #100c24" }}>
                          V
                        </span>
                      </span>
                    </span>
                    <span className="f1">
                      Ioana, Vlad and 386 others
                    </span>
                  </div>
                  <p className="tc f14" style={{ color: "#d9d4ee", marginTop: "6px" }}>
                    Stay until the lights come back. It takes 90 seconds.
                  </p>
                </div>
                <div className="mfoot clear">
                  <Link className="bt grow off" href="/outcome/success">
                    Starts in 0:41
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <span className="mut f13 tc">
            How the moment looks to a fan
          </span>
        </div>
      </div>
    </div>
  );
}
