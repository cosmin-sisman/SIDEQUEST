import Link from "next/link";
import { media } from "@/lib/media";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqQuestTeamD.dc.html (desktop, 1440)
export default function SqQuestTeamD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px" }}>
      <div className="dsh" style={{ minHeight: "900px" }}>
        <FanSidebar active="Season" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <Link className="ib" href="/season" aria-label="Back">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </Link>
            <div className="col f1">
              <h1 className="dsp f32">
                Team quest
              </h1>
            </div>
            <span className="dsearch">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16 16l4.5 4.5" />
              </svg>
              Search quests, places, friends
            </span>
            <Link className="cp lg sur" href="/streak">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
              </svg>
              6
            </Link>
            <Link className="cp lg sur mono" href="/shop">
              <span className="lime">
                640
              </span>
              {" pts"}
            </Link>
            <Link className="ib line" href="/inbox" aria-label="Inbox">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
              </svg>
            </Link>
          </header>
          <div className="dcont">
            <div className="dcols">
              <div className="col g24" style={{ minWidth: "0" }}>
                <div className="ph" style={{ height: "300px" }}>
                  <img src={media("35a5529041035d0d7150d3ef3da71a12.jpg")} alt="Cherry blossoms and tulips in a city garden" style={{ objectPosition: "center" }} />
                  <div className="scr full" />
                  <div className="abs" style={{ left: "28px", right: "28px", bottom: "24px" }}>
                    <div className="col g8">
                      <div className="rw g8">
                        <span className="cp ">
                          <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#ff5b3a", display: "block" }} />
                          Season
                        </span>
                        <span className="cp">
                          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="8" cy="9" r="3" />
                            <circle cx="16" cy="9" r="3" />
                            <path d="M2.500 19c.600-3 2.800-4.500 5.500-4.500s4.900 1.500 5.500 4.500M13 14.800c.900-.200 1.900-.300 3-.300 2.700 0 4.900 1.500 5.500 4.500" />
                          </svg>
                          Team of 2 to 5
                        </span>
                      </div>
                      <h1 className="dsp f48">
                        Floralia Spring
                      </h1>
                      <p className="mut f16">
                        Fill the herbarium together. Twelve species, one photo each, anyone on the team can add one.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col g12">
                  <div className="rw jb" style={{ alignItems: "flex-end" }}>
                    <div className="col g2">
                      <h2 className="dsp f22">
                        Herbarium
                      </h2>
                    </div>
                    <span className="mono lime">
                      5/12
                    </span>
                  </div>
                  <div className="gr c4" style={{ gap: "8px" }}>
                    <div className="ph" style={{ height: "120px", borderRadius: "16px" }}>
                      <img src={media("60d974092cb3679d553581637a90e5b4.jpg")} alt="Pressed leaves and flowers on notebook pages" style={{ objectPosition: "0% 0%" }} />
                      <div className="scr" />
                      <span className="b f12" style={{ position: "absolute", left: "8px", right: "6px", bottom: "6px" }}>
                        Cherry blossom
                      </span>
                    </div>
                    <div className="ph" style={{ height: "120px", borderRadius: "16px" }}>
                      <img src={media("60d974092cb3679d553581637a90e5b4.jpg")} alt="Pressed leaves and flowers on notebook pages" style={{ objectPosition: "33% 0%" }} />
                      <div className="scr" />
                      <span className="b f12" style={{ position: "absolute", left: "8px", right: "6px", bottom: "6px" }}>
                        Tulip
                      </span>
                    </div>
                    <div className="ph" style={{ height: "120px", borderRadius: "16px" }}>
                      <img src={media("60d974092cb3679d553581637a90e5b4.jpg")} alt="Pressed leaves and flowers on notebook pages" style={{ objectPosition: "66% 0%" }} />
                      <div className="scr" />
                      <span className="b f12" style={{ position: "absolute", left: "8px", right: "6px", bottom: "6px" }}>
                        Violet
                      </span>
                    </div>
                    <div className="ph" style={{ height: "120px", borderRadius: "16px" }}>
                      <img src={media("60d974092cb3679d553581637a90e5b4.jpg")} alt="Pressed leaves and flowers on notebook pages" style={{ objectPosition: "99% 0%" }} />
                      <div className="scr" />
                      <span className="b f12" style={{ position: "absolute", left: "8px", right: "6px", bottom: "6px" }}>
                        Oak leaf
                      </span>
                    </div>
                    <div className="ph" style={{ height: "120px", borderRadius: "16px" }}>
                      <img src={media("60d974092cb3679d553581637a90e5b4.jpg")} alt="Pressed leaves and flowers on notebook pages" style={{ objectPosition: "0% 50%" }} />
                      <div className="scr" />
                      <span className="b f12" style={{ position: "absolute", left: "8px", right: "6px", bottom: "6px" }}>
                        Daisy
                      </span>
                    </div>
                    <div className="card dash col jb" style={{ height: "120px", borderRadius: "16px", padding: "8px" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19c2-5 5-8 9-10" />
                      </svg>
                      <span className="sb f12 mut">
                        Primrose
                      </span>
                    </div>
                    <div className="card dash col jb" style={{ height: "120px", borderRadius: "16px", padding: "8px" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19c2-5 5-8 9-10" />
                      </svg>
                      <span className="sb f12 mut">
                        Bluebell
                      </span>
                    </div>
                    <div className="card dash col jb" style={{ height: "120px", borderRadius: "16px", padding: "8px" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19c2-5 5-8 9-10" />
                      </svg>
                      <span className="sb f12 mut">
                        Lily of the valley
                      </span>
                    </div>
                    <div className="card dash col jb" style={{ height: "120px", borderRadius: "16px", padding: "8px" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19c2-5 5-8 9-10" />
                      </svg>
                      <span className="sb f12 mut">
                        Buttercup
                      </span>
                    </div>
                    <div className="card dash col jb" style={{ height: "120px", borderRadius: "16px", padding: "8px" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19c2-5 5-8 9-10" />
                      </svg>
                      <span className="sb f12 mut">
                        Linden
                      </span>
                    </div>
                    <div className="card dash col jb" style={{ height: "120px", borderRadius: "16px", padding: "8px" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19c2-5 5-8 9-10" />
                      </svg>
                      <span className="sb f12 mut">
                        Magnolia
                      </span>
                    </div>
                    <div className="card dash col jb" style={{ height: "120px", borderRadius: "16px", padding: "8px" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6a94" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19c2-5 5-8 9-10" />
                      </svg>
                      <span className="sb f12 mut">
                        Fern
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <div className="col g10">
                  <Link className="bt full" href="/proof/photo">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                      <circle cx="12" cy="13" r="3.5" />
                    </svg>
                    Add a plant
                  </Link>
                  <Link className="bt full sec" href="/invite">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="9" cy="8" r="3.5" />
                      <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
                    </svg>
                    Invite a friend
                  </Link>
                </div>
                <div className="card" style={{ padding: "16px" }}>
                  <div className="rw jb">
                    <span className="b f16">
                      Team Balcony
                    </span>
                    <span className="mono lime f14">
                      5/12
                    </span>
                  </div>
                  <div className="rw g12" style={{ marginTop: "12px" }}>
                    <span className="col ac g4">
                      <span className="av" aria-hidden="true" style={{ width: "48px", height: "48px", background: "#d4ff3a", fontSize: "20px" }}>
                        A
                      </span>
                      <span className="f12 sb">
                        You
                      </span>
                      <span className="f11 mut">
                        2 found
                      </span>
                    </span>
                    <span className="col ac g4">
                      <span className="av" aria-hidden="true" style={{ width: "48px", height: "48px", background: "#4cd3ff", fontSize: "20px" }}>
                        I
                      </span>
                      <span className="f12 sb">
                        Ioana
                      </span>
                      <span className="f11 mut">
                        2 found
                      </span>
                    </span>
                    <span className="col ac g4">
                      <span className="av" aria-hidden="true" style={{ width: "48px", height: "48px", background: "#ffc83a", fontSize: "20px" }}>
                        V
                      </span>
                      <span className="f12 sb">
                        Vlad
                      </span>
                      <span className="f11 mut">
                        1 found
                      </span>
                    </span>
                    <Link className="col ac g4" href="/invite">
                      <span className="av" style={{ width: "48px", height: "48px", border: "2px dashed #3a3368", color: "#a9a3c9" }}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                      <span className="f12 sb">
                        Invite
                      </span>
                      <span className="f11 mut">
                        2 seats
                      </span>
                    </Link>
                  </div>
                  <div style={{ marginTop: "14px" }}>
                    <div className="rw" style={{ gap: "5px" }}>
                      <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#d4ff3a" }} />
                      <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#d4ff3a" }} />
                      <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#d4ff3a" }} />
                      <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#d4ff3a" }} />
                      <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#d4ff3a" }} />
                      <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
                      <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
                      <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
                      <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
                      <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
                      <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
                      <i className="f1" style={{ height: "8px", borderRadius: "99px", background: "#262050" }} />
                    </div>
                  </div>
                </div>
                <div className="card" style={{ padding: "16px" }}>
                  <span className="b f16">
                    Team tiers
                  </span>
                  <div className="rw g6" style={{ marginTop: "12px" }}>
                    <span className="f1 col ac g4">
                      <span className="it mono f12" style={{ width: "100%", height: "34px", borderRadius: "10px", background: "#d4ff3a", color: "#100c24" }}>
                        300
                      </span>
                    </span>
                    <span className="f1 col ac g4">
                      <span className="it mono f12" style={{ width: "100%", height: "34px", borderRadius: "10px", background: "#262050", color: "#a9a3c9" }}>
                        800
                      </span>
                    </span>
                    <span className="f1 col ac g4">
                      <span className="it mono f12" style={{ width: "100%", height: "34px", borderRadius: "10px", background: "#262050", color: "#a9a3c9" }}>
                        1,500
                      </span>
                    </span>
                    <span className="f1 col ac g4">
                      <span className="it mono f12" style={{ width: "100%", height: "34px", borderRadius: "10px", background: "#262050", color: "#a9a3c9" }}>
                        2,500
                      </span>
                    </span>
                    <span className="f1 col ac g4">
                      <span className="it mono f12" style={{ width: "100%", height: "34px", borderRadius: "10px", background: "#262050", color: "#a9a3c9" }}>
                        4,000
                      </span>
                    </span>
                  </div>
                  <span className="mut f13" style={{ display: "block", marginTop: "10px" }}>
                    Team XP 520. Everyone on the team gets each tier reward.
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
