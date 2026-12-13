import Link from "next/link";
import { media } from "@/lib/media";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqScheduleD.dc.html (desktop, 1440)
export default function SqScheduleD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px" }}>
      <div className="dsh" style={{ minHeight: "900px" }}>
        <FanSidebar active="Aurora" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <Link className="ib" href="/event" aria-label="Back">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </Link>
            <div className="col f1">
              <h1 className="dsp f32">
                Schedule
              </h1>
              <span className="mut f14">
                Saturday 10 July. Every set has a quest.
              </span>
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
            <div className="rw jb">
              <div className="sg">
                <span className="">
                  Fri 9
                </span>
                <span className="on">
                  Sat 10
                </span>
                <span className="">
                  Sun 11
                </span>
              </div>
              <div className="rw g8">
                <span className="cp sur lg">
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                  </svg>
                  Saved only
                </span>
                <span className="cp on lg">
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                  </svg>
                  With a quest
                </span>
              </div>
            </div>
            <div className="gr c4" style={{ gap: "14px", alignItems: "start" }}>
              <div className="col g10">
                <span className="b f14">
                  Main Stage
                </span>
                <div className="ph" style={{ height: "150px", borderRadius: "18px" }}>
                  <img src={media("42e6d6e87e7a855e5f9107a6c72809e3.jpg")} alt="A singer on stage in coral light" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="cp glass mono sm" style={{ position: "absolute", left: "10px", top: "10px" }}>
                    22:30
                  </span>
                  <span style={{ position: "absolute", right: "10px", top: "10px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="#ff5b3a" stroke="#ff5b3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                    </svg>
                  </span>
                  <div className="col" style={{ position: "absolute", left: "12px", right: "12px", bottom: "10px" }}>
                    <span className="dsp f18">
                      Ilinca Rae
                    </span>
                    <span className="rw jb f12" style={{ color: "#d9d4ee" }}>
                      <span>
                        Pop
                      </span>
                      <span className="mono lime">
                        +100 XP
                      </span>
                    </span>
                  </div>
                </div>
                <div className="ph" style={{ height: "170px", borderRadius: "18px" }}>
                  <img src={media("5c18b59d7037565d226a890512a7f3ce.jpg")} alt="Friends dancing in the crowd" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="cp glass mono sm" style={{ position: "absolute", left: "10px", top: "10px" }}>
                    23:45
                  </span>
                  <span style={{ position: "absolute", right: "10px", top: "10px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f7f3ea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                    </svg>
                  </span>
                  <div className="col" style={{ position: "absolute", left: "12px", right: "12px", bottom: "10px" }}>
                    <span className="dsp f18">
                      Soft Thunder
                    </span>
                    <span className="rw jb f12" style={{ color: "#d9d4ee" }}>
                      <span>
                        Electronic
                      </span>
                      <span className="mono lime">
                        +120 XP
                      </span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="col g10">
                <span className="b f14">
                  Small Stage
                </span>
                <div className="ph" style={{ height: "130px", borderRadius: "18px" }}>
                  <img src={media("42e6d6e87e7a855e5f9107a6c72809e3.jpg")} alt="A singer on stage in coral light" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="cp glass mono sm" style={{ position: "absolute", left: "10px", top: "10px" }}>
                    19:45
                  </span>
                  <span style={{ position: "absolute", right: "10px", top: "10px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f7f3ea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                    </svg>
                  </span>
                  <div className="col" style={{ position: "absolute", left: "12px", right: "12px", bottom: "10px" }}>
                    <span className="dsp f18">
                      Tides of June
                    </span>
                    <span className="rw jb f12" style={{ color: "#d9d4ee" }}>
                      <span>
                        Dream pop
                      </span>
                      <span className="mono lime">
                        +80 XP
                      </span>
                    </span>
                  </div>
                </div>
                <div className="ph" style={{ height: "150px", borderRadius: "18px" }}>
                  <img src={media("e01756abdc9db142b2eb2148fd27e6a7.jpg")} alt="An artist with a guitar on a small stage" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="cp glass mono sm" style={{ position: "absolute", left: "10px", top: "10px" }}>
                    21:30
                  </span>
                  <span style={{ position: "absolute", right: "10px", top: "10px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="#ff5b3a" stroke="#ff5b3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                    </svg>
                  </span>
                  <div className="col" style={{ position: "absolute", left: "12px", right: "12px", bottom: "10px" }}>
                    <span className="dsp f18">
                      Luna Vale
                    </span>
                    <span className="rw jb f12" style={{ color: "#d9d4ee" }}>
                      <span>
                        Indie folk
                      </span>
                      <span className="mono lime">
                        +80 XP
                      </span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="col g10">
                <span className="b f14">
                  Forest Stage
                </span>
                <div className="ph" style={{ height: "190px", borderRadius: "18px" }}>
                  <img src={media("2a010a6c5f7820f47739543b8b26c31a.jpg")} alt="A DJ behind the decks, backlit in violet" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="cp glass mono sm" style={{ position: "absolute", left: "10px", top: "10px" }}>
                    21:45
                  </span>
                  <span style={{ position: "absolute", right: "10px", top: "10px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f7f3ea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                    </svg>
                  </span>
                  <div className="col" style={{ position: "absolute", left: "12px", right: "12px", bottom: "10px" }}>
                    <span className="dsp f18">
                      Mono Fjord
                    </span>
                    <span className="rw jb f12" style={{ color: "#d9d4ee" }}>
                      <span>
                        House
                      </span>
                      <span className="mono lime">
                        +60 XP
                      </span>
                    </span>
                  </div>
                </div>
                <div className="ph" style={{ height: "150px", borderRadius: "18px" }}>
                  <img src={media("2a010a6c5f7820f47739543b8b26c31a.jpg")} alt="A DJ behind the decks, backlit in violet" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="cp glass mono sm" style={{ position: "absolute", left: "10px", top: "10px" }}>
                    23:30
                  </span>
                  <span style={{ position: "absolute", right: "10px", top: "10px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f7f3ea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                    </svg>
                  </span>
                  <div className="col" style={{ position: "absolute", left: "12px", right: "12px", bottom: "10px" }}>
                    <span className="dsp f18">
                      Nightbus Radio
                    </span>
                    <span className="rw jb f12" style={{ color: "#d9d4ee" }}>
                      <span>
                        Techno
                      </span>
                      <span className="mono lime">
                        +60 XP
                      </span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="col g10">
                <span className="b f14">
                  Lake Stage and Lumen
                </span>
                <div className="ph" style={{ height: "150px", borderRadius: "18px" }}>
                  <img src={media("e01756abdc9db142b2eb2148fd27e6a7.jpg")} alt="An artist with a guitar on a small stage" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="cp glass mono sm" style={{ position: "absolute", left: "10px", top: "10px" }}>
                    22:30
                  </span>
                  <span style={{ position: "absolute", right: "10px", top: "10px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f7f3ea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                    </svg>
                  </span>
                  <div className="col" style={{ position: "absolute", left: "12px", right: "12px", bottom: "10px" }}>
                    <span className="dsp f18">
                      Kino Sol
                    </span>
                    <span className="rw jb f12" style={{ color: "#d9d4ee" }}>
                      <span>
                        Soul
                      </span>
                      <span className="mono lime">
                        +80 XP
                      </span>
                    </span>
                  </div>
                </div>
                <div className="ph" style={{ height: "130px", borderRadius: "18px" }}>
                  <img src={media("235719d3ae24b5b504b9c522c182c54a.jpg")} alt="A tunnel of glowing light tubes at night" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="cp glass mono sm" style={{ position: "absolute", left: "10px", top: "10px" }}>
                    23:00
                  </span>
                  <span style={{ position: "absolute", right: "10px", top: "10px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="#ff5b3a" stroke="#ff5b3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                    </svg>
                  </span>
                  <div className="col" style={{ position: "absolute", left: "12px", right: "12px", bottom: "10px" }}>
                    <span className="dsp f18">
                      Lumen goes dark
                    </span>
                    <span className="rw jb f12" style={{ color: "#d9d4ee" }}>
                      <span>
                        Live moment
                      </span>
                      <span className="mono lime">
                        +150 XP
                      </span>
                    </span>
                  </div>
                </div>
                <div className="ph" style={{ height: "150px", borderRadius: "18px" }}>
                  <img src={media("e41a2f1003915d09d5e4fbff5794078d.jpg")} alt="Confetti and fireworks above the main stage" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span className="cp glass mono sm" style={{ position: "absolute", left: "10px", top: "10px" }}>
                    00:30
                  </span>
                  <span style={{ position: "absolute", right: "10px", top: "10px" }}>
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f7f3ea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" />
                    </svg>
                  </span>
                  <div className="col" style={{ position: "absolute", left: "12px", right: "12px", bottom: "10px" }}>
                    <span className="dsp f18">
                      Closing fireworks
                    </span>
                    <span className="rw jb f12" style={{ color: "#d9d4ee" }}>
                      <span>
                        Finale
                      </span>
                      <span className="mono lime">
                        +100 XP
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
