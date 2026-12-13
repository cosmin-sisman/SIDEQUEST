import Link from "next/link";
import { media } from "@/lib/media";
import { ConsoleSidebar } from "@/components/shell/ConsoleSidebar";

// Design: design-ref/SqCSeasonD.dc.html (desktop, 1440)
export default function SqCSeasonD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "949px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="csh" style={{ minHeight: "900px" }}>
        <ConsoleSidebar active="Seasons" />
        <div style={{ minWidth: "0" }}>
          <header className="ctop">
            <div className="col f1">
              <h1 className="dsp f26">
                Aurora Summer
              </h1>
              <span className="mut f13">
                Season pass, 1 June to 31 August
              </span>
            </div>
            <Link className="bt md sec" href="/season">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              Preview as a fan
            </Link>
            <button type="button" className="bt md">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              New season
            </button>
          </header>
          <div className="ccont col g20">
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 360px", gap: "20px", alignItems: "start" }}>
              <div className="col g20">
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">
                        Chapters
                      </h2>
                      <span className="mut f13">
                        Events and city weeks in order
                      </span>
                    </div>
                    <button type="button" className="bt xs sec">
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                      Add a chapter
                    </button>
                  </div>
                  <div className="rw g12 ast">
                    <div className="card col g8 f1" style={{ padding: "16px", borderRadius: "18px", minWidth: "0" }}>
                      <div className="rw jb">
                        <span className="mut f12 sb">
                          Chapter 1
                        </span>
                        <span className="cp sm line">
                          Ended
                        </span>
                      </div>
                      <span className="dsp f20">
                        The city warms up
                      </span>
                      <span className="mut f13">
                        June, city quests
                      </span>
                      <span className="mono f13 mut">
                        8 quests, 6,940 fans
                      </span>
                    </div>
                    <div className="card sel col g8 f1" style={{ padding: "16px", borderRadius: "18px", minWidth: "0" }}>
                      <div className="rw jb">
                        <span className="mut f12 sb">
                          Chapter 2
                        </span>
                        <span className="cp sm ok">
                          Live
                        </span>
                      </div>
                      <span className="dsp f20">
                        Aurora
                      </span>
                      <span className="mut f13">
                        9 to 11 July, the festival
                      </span>
                      <span className="mono f13 lime">
                        24 quests, 14,200 fans
                      </span>
                    </div>
                    <div className="card col g8 f1" style={{ padding: "16px", borderRadius: "18px", minWidth: "0" }}>
                      <div className="rw jb">
                        <span className="mut f12 sb">
                          Chapter 3
                        </span>
                        <span className="cp sm sky">
                          Scheduled
                        </span>
                      </div>
                      <span className="dsp f20">
                        After the lights
                      </span>
                      <span className="mut f13">
                        August, back in the city
                      </span>
                      <span className="mono f13 mut">
                        5 quests drafted
                      </span>
                    </div>
                  </div>
                </section>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">
                        Tiers and who reached them
                      </h2>
                      <span className="mut f13">
                        Fans who reached each tier so far
                      </span>
                    </div>
                    <button type="button" className="bt xs sec">
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4" />
                      </svg>
                      Edit tiers
                    </button>
                  </div>
                  <div className="rw g14" style={{ padding: "12px 0" }}>
                    <span className="it mono f14" style={{ width: "36px", height: "36px", borderRadius: "99px", background: "#ff5b3a", color: "#100c24" }}>
                      1
                    </span>
                    <span className="col" style={{ width: "190px", flexShrink: "0" }}>
                      <span className="b f14">
                        Sticker pack
                      </span>
                      <span className="mono f12 mut">
                        500 season XP
                      </span>
                    </span>
                    <span className="f1">
                      <div className="pb" style={{ height: "10px", background: "#262050" }}>
                        <i style={{ width: "100.0%", background: "#ff5b3a" }} />
                      </div>
                    </span>
                    <span className="mono f13" style={{ width: "52px", textAlign: "right" }}>
                      9,840
                    </span>
                  </div>
                  <div className="rw g14" style={{ padding: "12px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="it mono f14" style={{ width: "36px", height: "36px", borderRadius: "99px", background: "#ff5b3a", color: "#100c24" }}>
                      2
                    </span>
                    <span className="col" style={{ width: "190px", flexShrink: "0" }}>
                      <span className="b f14">
                        A drink from Brisa
                      </span>
                      <span className="mono f12 mut">
                        1,200 season XP
                      </span>
                    </span>
                    <span className="f1">
                      <div className="pb" style={{ height: "10px", background: "#262050" }}>
                        <i style={{ width: "62.19512195121951%", background: "#ff5b3a" }} />
                      </div>
                    </span>
                    <span className="mono f13" style={{ width: "52px", textAlign: "right" }}>
                      6,120
                    </span>
                  </div>
                  <div className="rw g14" style={{ padding: "12px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="it mono f14" style={{ width: "36px", height: "36px", borderRadius: "99px", background: "#262050", color: "#f7f3ea" }}>
                      3
                    </span>
                    <span className="col" style={{ width: "190px", flexShrink: "0" }}>
                      <span className="b f14">
                        15% off at Nord
                      </span>
                      <span className="mono f12 mut">
                        2,200 season XP
                      </span>
                    </span>
                    <span className="f1">
                      <div className="pb" style={{ height: "10px", background: "#262050" }}>
                        <i style={{ width: "34.65447154471545%", background: "#ff5b3a" }} />
                      </div>
                    </span>
                    <span className="mono f13" style={{ width: "52px", textAlign: "right" }}>
                      3,410
                    </span>
                  </div>
                  <div className="rw g14" style={{ padding: "12px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="it mono f14" style={{ width: "36px", height: "36px", borderRadius: "99px", background: "#262050", color: "#f7f3ea" }}>
                      4
                    </span>
                    <span className="col" style={{ width: "190px", flexShrink: "0" }}>
                      <span className="b f14">
                        Front-of-stage, one set
                      </span>
                      <span className="mono f12 mut">
                        3,500 season XP
                      </span>
                    </span>
                    <span className="f1">
                      <div className="pb" style={{ height: "10px", background: "#262050" }}>
                        <i style={{ width: "12.245934959349594%", background: "#ff5b3a" }} />
                      </div>
                    </span>
                    <span className="mono f13" style={{ width: "52px", textAlign: "right" }}>
                      1,205
                    </span>
                  </div>
                  <div className="rw g14" style={{ padding: "12px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="it mono f14" style={{ width: "36px", height: "36px", borderRadius: "99px", background: "#262050", color: "#f7f3ea" }}>
                      5
                    </span>
                    <span className="col" style={{ width: "190px", flexShrink: "0" }}>
                      <span className="b f14">
                        Meet and greet draw
                      </span>
                      <span className="mono f12 mut">
                        5,500 season XP
                      </span>
                    </span>
                    <span className="f1">
                      <div className="pb" style={{ height: "10px", background: "#262050" }}>
                        <i style={{ width: "2.154471544715447%", background: "#ff5b3a" }} />
                      </div>
                    </span>
                    <span className="mono f13" style={{ width: "52px", textAlign: "right" }}>
                      212
                    </span>
                  </div>
                </section>
              </div>
              <div className="col g20">
                <div className="card vio col g10" style={{ padding: "18px" }}>
                  <span className="f13 sb rw g6">
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 18V5l11-2v13" />
                      <circle cx="6" cy="18" r="3" />
                      <circle cx="17" cy="16" r="3" />
                    </svg>
                    Signature mechanic
                  </span>
                  <span className="dsp f24">
                    Live moments and audio matches pay double season XP
                  </span>
                  <span className="f13 sb">
                    Every season has one. It decides which proofs feel special for three months.
                  </span>
                </div>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">
                        Season
                      </h2>
                    </div>
                  </div>
                  <div className="kv" style={{ padding: "8px 0" }}>
                    <span className="mut">
                      Runs
                    </span>
                    <span className="sb">
                      1 June to 31 August
                    </span>
                  </div>
                  <div className="kv" style={{ padding: "8px 0" }}>
                    <span className="mut">
                      Fans with season XP
                    </span>
                    <span className="sb">
                      16,480
                    </span>
                  </div>
                  <div className="kv" style={{ padding: "8px 0" }}>
                    <span className="mut">
                      Median season XP
                    </span>
                    <span className="sb">
                      1,060
                    </span>
                  </div>
                  <div className="kv" style={{ padding: "8px 0" }}>
                    <span className="mut">
                      Resets on
                    </span>
                    <span className="sb">
                      1 September, 00:00
                    </span>
                  </div>
                  <div className="kv" style={{ padding: "8px 0" }}>
                    <span className="mut">
                      Levels
                    </span>
                    <span className="sb">
                      Not touched by the reset
                    </span>
                  </div>
                </section>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">
                        Other seasons
                      </h2>
                    </div>
                  </div>
                  <div className="rw g12" style={{ padding: "9px 0" }}>
                    <img className="th" src={media("3b1a27174a2569dfe126f11d11e296b3.jpg")} alt="" style={{ width: "40px", height: "40px", borderRadius: "11px", objectPosition: "center" }} />
                    <span className="col f1">
                      <span className="b f14">
                        Polar Winter
                      </span>
                      <span className="mut f12">
                        Daily doors, streak freezes
                      </span>
                    </span>
                    <span className="cp sm ">
                      Draft
                    </span>
                  </div>
                  <div className="rw g12" style={{ padding: "9px 0" }}>
                    <img className="th" src={media("35a5529041035d0d7150d3ef3da71a12.jpg")} alt="" style={{ width: "40px", height: "40px", borderRadius: "11px", objectPosition: "center" }} />
                    <span className="col f1">
                      <span className="b f14">
                        Floralia Spring
                      </span>
                      <span className="mut f12">
                        Team herbarium
                      </span>
                    </span>
                    <span className="cp sm line">
                      Ended
                    </span>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
