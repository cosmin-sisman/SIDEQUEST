import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqCEventsD.dc.html (desktop, 1440)
export default function SqCEventsD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="ftop">
        <span className="rw g16">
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
          <span className="cp sur">
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3" />
            </svg>
            Northlight Events
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 9l7 7 7-7" />
            </svg>
          </span>
        </span>
        <span className="rw g8">
          <span className="cp lg on">
            Events
          </span>
          <span className="cp lg sur">
            Partners
          </span>
          <span className="cp lg sur">
            Billing
          </span>
        </span>
        <span className="rw g12">
          <button type="button" className="ib sm line" aria-label="Help">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.400-1 1-1 1.700M12 17v.5" />
            </svg>
          </button>
          <span className="av" aria-hidden="true" style={{ width: "36px", height: "36px", background: "#4cd3ff", fontSize: "15px" }}>
            R
          </span>
        </span>
      </div>
      <div className="col g24" style={{ padding: "36px 48px 56px", maxWidth: "1320px", margin: "0 auto" }}>
        <div className="rw jb g12">
          <div className="col g4">
            <h1 className="dsp f40">
              Your events
            </h1>
            <span className="mut f14">
              Northlight Events, 4 events, 2 live
            </span>
          </div>
          <Link className="bt md" href="/console/events/new">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Create an event
          </Link>
        </div>
        <div className="gr c3" style={{ gap: "20px" }}>
          <Link className="card hid col" href="/console">
            <div className="ph" style={{ height: "170px", borderRadius: "0" }}>
              <img src={media("efc9028b23b228ad7b7f5589abdc6095.jpg")} alt="A festival on the lake shore in the evening" style={{ objectPosition: "center 75%" }} />
              <span className="cp glass" style={{ position: "absolute", left: "12px", top: "12px" }}>
                <span className="live" style={{ marginRight: "2px" }} />
                Live
              </span>
              <span className="cp glass" style={{ position: "absolute", right: "12px", top: "12px" }}>
                Festival
              </span>
            </div>
            <span className="col g12" style={{ padding: "16px 18px 18px" }}>
              <span className="col g2">
                <span className="dsp f24">
                  Aurora Summer
                </span>
                <span className="mut f13">
                  9 to 11 July, on the lake shore
                </span>
              </span>
              <span className="rw jb">
                <span className="col">
                  <span className="mono f16">
                    4,812
                  </span>
                  <span className="mut f12">
                    playing now
                  </span>
                </span>
                <span className="col">
                  <span className="mono f16">
                    24
                  </span>
                  <span className="mut f12">
                    quests
                  </span>
                </span>
                <span className="col">
                  <span className="mono f16">
                    6
                  </span>
                  <span className="mut f12">
                    partners
                  </span>
                </span>
              </span>
            </span>
          </Link>
          <Link className="card hid col" href="/console/quests">
            <div className="ph" style={{ height: "170px", borderRadius: "0" }}>
              <img src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="A colourful mural on the corner of an old apartment block" style={{ objectPosition: "center" }} />
              <span className="cp glass" style={{ position: "absolute", left: "12px", top: "12px" }}>
                <span className="live" style={{ marginRight: "2px" }} />
                Live
              </span>
              <span className="cp glass" style={{ position: "absolute", right: "12px", top: "12px" }}>
                City
              </span>
            </div>
            <span className="col g12" style={{ padding: "16px 18px 18px" }}>
              <span className="col g2">
                <span className="dsp f24">
                  City murals
                </span>
                <span className="mut f13">
                  All year, Bucharest
                </span>
              </span>
              <span className="rw jb">
                <span className="col">
                  <span className="mono f16">
                    1,940
                  </span>
                  <span className="mut f12">
                    fans this month
                  </span>
                </span>
                <span className="col">
                  <span className="mono f16">
                    8
                  </span>
                  <span className="mut f12">
                    places
                  </span>
                </span>
                <span className="col">
                  <span className="mono f16">
                    1
                  </span>
                  <span className="mut f12">
                    quest
                  </span>
                </span>
              </span>
            </span>
          </Link>
          <Link className="card hid col" href="/console/events/new">
            <div className="ph" style={{ height: "170px", borderRadius: "0" }}>
              <img src={media("3b1a27174a2569dfe126f11d11e296b3.jpg")} alt="A winter night market with string lights and snow" style={{ objectPosition: "center" }} />
              <span className="cp glass" style={{ position: "absolute", left: "12px", top: "12px" }}>
                Draft
              </span>
              <span className="cp glass" style={{ position: "absolute", right: "12px", top: "12px" }}>
                Market
              </span>
            </div>
            <span className="col g12" style={{ padding: "16px 18px 18px" }}>
              <span className="col g2">
                <span className="dsp f24">
                  Polar Market
                </span>
                <span className="mut f13">
                  5 to 23 December, Old Town
                </span>
              </span>
              <span className="rw jb">
                <span className="col">
                  <span className="mono f16">
                    3
                  </span>
                  <span className="mut f12">
                    quests drafted
                  </span>
                </span>
                <span className="col">
                  <span className="mono f16">
                    10
                  </span>
                  <span className="mut f12">
                    stalls
                  </span>
                </span>
                <span className="col">
                  <span className="mono f16">
                    0
                  </span>
                  <span className="mut f12">
                    partners
                  </span>
                </span>
              </span>
            </span>
          </Link>
          <Link className="card hid col" href="/console/analytics">
            <div className="ph" style={{ height: "170px", borderRadius: "0" }}>
              <img src={media("35a5529041035d0d7150d3ef3da71a12.jpg")} alt="Cherry blossoms and tulips in a city garden" style={{ objectPosition: "center" }} />
              <span className="cp glass" style={{ position: "absolute", left: "12px", top: "12px" }}>
                Ended
              </span>
              <span className="cp glass" style={{ position: "absolute", right: "12px", top: "12px" }}>
                City garden
              </span>
            </div>
            <span className="col g12" style={{ padding: "16px 18px 18px" }}>
              <span className="col g2">
                <span className="dsp f24">
                  Floralia Spring
                </span>
                <span className="mut f13">
                  Ended 31 May
                </span>
              </span>
              <span className="rw jb">
                <span className="col">
                  <span className="mono f16">
                    9,210
                  </span>
                  <span className="mut f12">
                    fans
                  </span>
                </span>
                <span className="col">
                  <span className="mono f16">
                    61%
                  </span>
                  <span className="mut f12">
                    came back
                  </span>
                </span>
                <span className="col">
                  <span className="mono f16">
                    12
                  </span>
                  <span className="mut f12">
                    quests
                  </span>
                </span>
              </span>
            </span>
          </Link>
          <Link className="card dash col ac jc tc g10" href="/console/events/new" style={{ padding: "28px", minHeight: "300px" }}>
            <span className="it" style={{ width: "52px", height: "52px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
              <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
            <span className="dsp f22">
              Create an event
            </span>
            <span className="mut f13" style={{ maxWidth: "240px" }}>
              A festival, a market, a museum night, a whole neighbourhood.
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
