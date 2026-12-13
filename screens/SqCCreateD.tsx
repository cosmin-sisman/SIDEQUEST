import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqCCreateD.dc.html (desktop, 1440)
export default function SqCCreateD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "1222px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="ftop">
        <Link className="ib sm line" href="/console/events" aria-label="Close">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
        <span className="rw g28">
          <span className="rw g8 f14 sb ">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#f7f3ea", color: "#100c24" }}>
              1
            </span>
            Basics
          </span>
          <span className="rw g8 f14 sb mut">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
              2
            </span>
            Places
          </span>
          <span className="rw g8 f14 sb mut">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
              3
            </span>
            Season
          </span>
          <span className="rw g8 f14 sb mut">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
              4
            </span>
            Partners
          </span>
          <span className="rw g8 f14 sb mut">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
              5
            </span>
            Go live
          </span>
        </span>
        <span className="rw g12">
          <span className="mut f13 sb rw g6">
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3ddc84" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            Draft saved
          </span>
          <Link className="bt sec md" href="/console/events">
            Back
          </Link>
          <Link className="bt md" href="/console/places">
            Continue to places
          </Link>
        </span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 400px", gap: "48px", alignItems: "start", padding: "40px 56px 56px", maxWidth: "1280px", margin: "0 auto" }}>
        <div className="col g24">
          <h1 className="dsp f40">
            Create an event
          </h1>
          <div className="fld">
            <span className="lab">
              What kind of place is it?
            </span>
            <div className="gr c4" style={{ gap: "10px" }}>
              <div className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 18h18M5 18V9l7-4 7 4v9M9 18v-5h6v5" />
                </svg>
                <span className="b f15">
                  Festival
                </span>
                <span className="mut f12">
                  Stages and a gate
                </span>
              </div>
              <div className="card sel col g8" style={{ padding: "14px", borderRadius: "18px" }}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M10 20v-6h4v6" />
                </svg>
                <span className="b f15">
                  Market or fair
                </span>
                <span className="mut f12">
                  Stalls and makers
                </span>
              </div>
              <div className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3" />
                </svg>
                <span className="b f15">
                  Venue or mall
                </span>
                <span className="mut f12">
                  Shops under one roof
                </span>
              </div>
              <div className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14" />
                </svg>
                <span className="b f15">
                  City or district
                </span>
                <span className="mut f12">
                  Streets and places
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
                Polar Market
              </span>
            </div>
          </div>
          <div className="gr c2">
            <div className="fld">
              <span className="lab">
                First day
              </span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
                </svg>
                <span className="f1">
                  5 December
                </span>
              </div>
            </div>
            <div className="fld">
              <span className="lab">
                Last day
              </span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
                </svg>
                <span className="f1">
                  23 December
                </span>
              </div>
            </div>
          </div>
          <div className="gr c2">
            <div className="fld">
              <span className="lab">
                Open from
              </span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <span className="f1">
                  16:00
                </span>
              </div>
            </div>
            <div className="fld">
              <span className="lab">
                Until
              </span>
              <div className="inp">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <span className="f1">
                  23:00
                </span>
              </div>
            </div>
          </div>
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
                Old Town Square, Bucharest
              </span>
            </div>
            <span className="f12 mut">
              You draw the exact area in the next step.
            </span>
          </div>
          <div className="fld">
            <span className="lab">
              Visitors you expect
            </span>
            <div className="inp">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="8" r="3.5" />
                <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
              </svg>
              <span className="f1">
                40,000
              </span>
            </div>
          </div>
          <div className="fld">
            <span className="lab">
              One line for fans
            </span>
            <div className="inp area">
              <span className="f1">
                Ten stalls, one passport, a winter worth going out for.
              </span>
            </div>
          </div>
          <div className="fld">
            <span className="lab">
              Cover photo
            </span>
            <div className="card rw g12" style={{ padding: "10px" }}>
              <img className="th" src={media("3b1a27174a2569dfe126f11d11e296b3.jpg")} alt="" style={{ width: "72px", height: "72px", borderRadius: "14px", objectPosition: "center" }} />
              <span className="col f1">
                <span className="b f14">
                  polar-market.jpg
                </span>
                <span className="mut f12">
                  Shown on the event hub and on every quest here
                </span>
              </span>
              <button type="button" className="bt xs sec">
                Replace
              </button>
            </div>
          </div>
        </div>
        <div className="col g16">
          <span className="lab">
            How fans will see it
          </span>
          <div className="ph" style={{ height: "230px" }}>
            <img src={media("3b1a27174a2569dfe126f11d11e296b3.jpg")} alt="A winter night market with string lights and snow" style={{ objectPosition: "center" }} />
            <div className="scr" />
            <span className="cp glass" style={{ position: "absolute", left: "14px", top: "14px" }}>
              Chapter 1 of Polar Winter
            </span>
            <div className="col g6" style={{ position: "absolute", left: "18px", right: "18px", bottom: "16px" }}>
              <h2 className="dsp f36">
                Polar Market
              </h2>
              <span className="f14" style={{ color: "#d9d4ee" }}>
                Old Town Square, 5 to 23 December
              </span>
            </div>
          </div>
          <div className="card" style={{ padding: "16px" }}>
            <span className="b">
              Before you go live
            </span>
            <div className="col g10" style={{ marginTop: "12px" }}>
              <div className="rw g10 f14">
                <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                  <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <span className="f1 ">
                  Name, dates and cover
                </span>
              </div>
              <div className="rw g10 f14">
                <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
                  <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="4" />
                  </svg>
                </span>
                <span className="f1 mut">
                  At least 3 places with a check-in
                </span>
              </div>
              <div className="rw g10 f14">
                <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
                  <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="4" />
                  </svg>
                </span>
                <span className="f1 mut">
                  A season to belong to
                </span>
              </div>
              <div className="rw g10 f14">
                <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>
                  <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="4" />
                  </svg>
                </span>
                <span className="f1 mut">
                  One quest ready to publish
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
