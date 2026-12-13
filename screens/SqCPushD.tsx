import { media } from "@/lib/media";
import { ConsoleSidebar } from "@/components/shell/ConsoleSidebar";

// Design: design-ref/SqCPushD.dc.html (desktop, 1440)
export default function SqCPushD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "1079px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="csh" style={{ minHeight: "900px" }}>
        <ConsoleSidebar active="Push" />
        <div style={{ minWidth: "0" }}>
          <header className="ctop">
            <div className="col f1">
              <h1 className="dsp f26">
                Push and announcements
              </h1>
              <span className="mut f13">
                Each fan gets at most two a day
              </span>
            </div>
            <button type="button" className="bt md sec">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5" />
              </svg>
              Templates
            </button>
          </header>
          <div className="ctabs">
            <span className="ctab on">
              New message
            </span>
            <span className="ctab">
              Scheduled 2
            </span>
            <span className="ctab">
              Sent 3
            </span>
          </div>
          <div className="ccont col g20">
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 300px", gap: "32px", alignItems: "start" }}>
              <div className="col g16">
                <div className="fld">
                  <span className="lab">
                    Who gets it
                  </span>
                  <div className="card col g10" style={{ padding: "14px" }}>
                    <div className="rw g8 wr">
                      <span className="cp lime">
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                          <circle cx="12" cy="10" r="2.5" />
                        </svg>
                        At Aurora now
                      </span>
                      <span className="cp">
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="8" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                        Within 300 m of the Lake Stage
                      </span>
                      <span className="cp">
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                        Has not finished Aurora stages
                      </span>
                      <span className="cp line">
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                        Add a rule
                      </span>
                    </div>
                    <div className="rw jb">
                      <span className="mono f24">
                        {"1,240 "}
                        <span className="f13 mut">
                          fans
                        </span>
                      </span>
                      <span className="mut f13">
                        118 left out, they already got two today
                      </span>
                    </div>
                  </div>
                </div>
                <div className="fld">
                  <span className="lab">
                    Title
                  </span>
                  <div className="inp on">
                    <span className="f1">
                      Space at the Lake Stage right now
                    </span>
                  </div>
                  <span className="f12 mut">
                    34 of 50 characters
                  </span>
                </div>
                <div className="fld">
                  <span className="lab">
                    Message
                  </span>
                  <div className="inp area">
                    <span className="f1">
                      Kino Sol starts in 10 minutes. Tap in for double XP.
                    </span>
                  </div>
                </div>
                <div className="gr c2">
                  <div className="fld">
                    <span className="lab">
                      Opens
                    </span>
                    <div className="inp">
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M15.500 8.500l-2 5-5 2 2-5z" />
                      </svg>
                      <span className="f1">
                        Aurora stages
                      </span>
                    </div>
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
                        Now
                      </span>
                    </div>
                  </div>
                </div>
                <div className="rw g10">
                  <button type="button" className="bt md">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 3L3 10l7 3 3 7zM10 13l5-5" />
                    </svg>
                    Send to 1,240 fans
                  </button>
                  <button type="button" className="bt md sec">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 3h10v18H7zM11 18h2" />
                    </svg>
                    Send a test to my phone
                  </button>
                </div>
              </div>
              <div className="col ac g12">
                <div className="phn" style={{ width: "260px", height: "541px", borderRadius: "36px" }}>
                  <div style={{ width: "390px", height: "844px", transform: "scale(0.62)", transformOrigin: "0 0", overflow: "hidden", borderRadius: "0px" }}>
                    <div style={{ width: "390px", height: "844px", background: "#100c24", position: "relative", overflow: "hidden" }}>
                      <img src={media("efc9028b23b228ad7b7f5589abdc6095.jpg")} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 70%" }} />
                      <div className="scr dk" />
                      <div className="col ac" style={{ position: "relative", paddingTop: "86px" }}>
                        <span className="f18 sb">
                          Saturday, 10 July
                        </span>
                        <span className="dsp f96" style={{ lineHeight: "1" }}>
                          22:20
                        </span>
                      </div>
                      <div style={{ position: "absolute", left: "14px", right: "14px", top: "300px", background: "rgba(27,22,56,.92)", borderRadius: "24px", padding: "14px 16px" }} className="rw g12 as">
                        <span className="it" style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#d4ff3a", color: "#100c24" }}>
                          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
                          </svg>
                        </span>
                        <span className="col f1 g2">
                          <span className="rw jb">
                            <span className="b f15">
                              Space at the Lake Stage right now
                            </span>
                            <span className="mut f12">
                              now
                            </span>
                          </span>
                          <span className="f14" style={{ color: "#d9d4ee" }}>
                            Kino Sol starts in 10 minutes. Tap in for double XP.
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <span className="mut f13">
                  How it lands on a locked phone
                </span>
              </div>
            </div>
            <section className="card" style={{ padding: "18px" }}>
              <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                <div className="col g2">
                  <h2 className="b f16">
                    Sent today
                  </h2>
                </div>
              </div>
              <table className="tbl">
                <thead>
                  <tr>
                    <th className="">
                      Message
                    </th>
                    <th className="">
                      Sent
                    </th>
                    <th className="num">
                      To
                    </th>
                    <th className="num">
                      Delivered
                    </th>
                    <th className="num">
                      Opened
                    </th>
                    <th className="num">
                      Quests started
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="">
                      <span className="rw g10">
                        <span className="col">
                          <span className="b">
                            Luna Vale starts at the Small Stage
                          </span>
                          <span className="mut f12">
                            Artists you saved
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      21:25
                    </td>
                    <td className="num">
                      860
                    </td>
                    <td className="num">
                      99.0%
                    </td>
                    <td className="num">
                      <span className="mono lime">
                        57%
                      </span>
                    </td>
                    <td className="num">
                      402
                    </td>
                  </tr>
                  <tr>
                    <td className="">
                      <span className="rw g10">
                        <span className="col">
                          <span className="b">
                            Brisa cans are going, 230 left
                          </span>
                          <span className="mut f12">
                            Limited drop
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      21:20
                    </td>
                    <td className="num">
                      2,180
                    </td>
                    <td className="num">
                      98.1%
                    </td>
                    <td className="num">
                      <span className="mono lime">
                        33%
                      </span>
                    </td>
                    <td className="num">
                      96
                    </td>
                  </tr>
                  <tr>
                    <td className="">
                      <span className="rw g10">
                        <span className="col">
                          <span className="b">
                            Gates are open, your first quest is at the entrance
                          </span>
                          <span className="mut f12">
                            Everyone with a ticket
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      14:05
                    </td>
                    <td className="num">
                      9,640
                    </td>
                    <td className="num">
                      98.8%
                    </td>
                    <td className="num">
                      <span className="mono lime">
                        62%
                      </span>
                    </td>
                    <td className="num">
                      5,020
                    </td>
                  </tr>
                </tbody>
              </table>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
