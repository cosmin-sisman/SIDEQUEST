import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqCEventsM.dc.html (phone, 390)
export default function SqCEventsM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "1494px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "36px" }}>
      <div className="cmtop">
        <span className="rw g10">
          <span className="it" style={{ width: "28px", height: "28px", borderRadius: "8px", background: "#d4ff3a" }}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
            </svg>
          </span>
          <span className="dsp" style={{ fontSize: "18px", color: "#f7f3ea" }}>
            sidequest
          </span>
        </span>
        <span className="f1" />
        <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: "#4cd3ff", fontSize: "14px" }}>
          R
        </span>
      </div>
      <div className="col g16" style={{ padding: "20px 16px" }}>
        <div className="rw jb g12">
          <div className="col g4">
            <h1 className="dsp f32">
              Your events
            </h1>
            <span className="mut f14">
              Northlight Events, 4 events, 2 live
            </span>
          </div>
        </div>
        <div className="gr " style={{ gap: "14px" }}>
          <Link className="card hid col" href="/console">
            <div className="ph" style={{ height: "130px", borderRadius: "0" }}>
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
            <div className="ph" style={{ height: "130px", borderRadius: "0" }}>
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
            <div className="ph" style={{ height: "130px", borderRadius: "0" }}>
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
            <div className="ph" style={{ height: "130px", borderRadius: "0" }}>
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
          <Link className="card dash col ac jc tc g10" href="/console/events/new" style={{ padding: "28px", minHeight: "160px" }}>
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
