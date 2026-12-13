import Link from "next/link";
import { media } from "@/lib/media";
import { ConsoleSidebar } from "@/components/shell/ConsoleSidebar";

// Design: design-ref/SqCPartnersD.dc.html (desktop, 1440)
export default function SqCPartnersD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "949px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="csh" style={{ minHeight: "900px" }}>
        <ConsoleSidebar active="Partners" />
        <div style={{ minWidth: "0" }}>
          <header className="ctop">
            <div className="col f1">
              <h1 className="dsp f26">
                Partners
              </h1>
              <span className="mut f13">
                5 partners, 1 quest waiting for you
              </span>
            </div>
            <button type="button" className="bt md">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Invite a partner
            </button>
          </header>
          <div className="ctabs">
            <span className="ctab on">
              Partners 5
            </span>
            <span className="ctab">
              Waiting for approval 1
            </span>
            <span className="ctab">
              Reports
            </span>
          </div>
          <div className="ccont col g20">
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 380px", gap: "20px", alignItems: "start" }}>
              <div className="col g20">
                <div className="card" style={{ padding: "6px 8px" }}>
                  <table className="tbl">
                    <thead>
                      <tr>
                        <th className="">
                          Partner
                        </th>
                        <th className="">
                          Quests
                        </th>
                        <th className="num">
                          Fans reached
                        </th>
                        <th className="">
                          Prize budget used
                        </th>
                        <th className="">
                          Status
                        </th>
                        <th className="" />
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="">
                          <span className="rw g10">
                            <span className="it dsp" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#ff5b3a", color: "#100c24", fontSize: "18px" }}>
                              b
                            </span>
                            <span className="col">
                              <span className="b">
                                Brisa
                              </span>
                              <span className="mut f12">
                                Drinks
                              </span>
                            </span>
                          </span>
                        </td>
                        <td className="">
                          1 live, 1 in review
                        </td>
                        <td className="num">
                          6,420
                        </td>
                        <td className="">
                          88 of 300 cans
                        </td>
                        <td className="">
                          <span className="cp sm ok">
                            Active
                          </span>
                        </td>
                        <td className="">
                          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="5" cy="12" r="1.500" />
                            <circle cx="12" cy="12" r="1.500" />
                            <circle cx="19" cy="12" r="1.500" />
                          </svg>
                        </td>
                      </tr>
                      <tr>
                        <td className="">
                          <span className="rw g10">
                            <span className="it dsp" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#4cd3ff", color: "#100c24", fontSize: "18px" }}>
                              n
                            </span>
                            <span className="col">
                              <span className="b">
                                Nord
                              </span>
                              <span className="mut f12">
                                Apparel
                              </span>
                            </span>
                          </span>
                        </td>
                        <td className="">
                          1 live
                        </td>
                        <td className="num">
                          2,180
                        </td>
                        <td className="">
                          36% of 1,000 codes
                        </td>
                        <td className="">
                          <span className="cp sm ok">
                            Active
                          </span>
                        </td>
                        <td className="">
                          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="5" cy="12" r="1.500" />
                            <circle cx="12" cy="12" r="1.500" />
                            <circle cx="19" cy="12" r="1.500" />
                          </svg>
                        </td>
                      </tr>
                      <tr>
                        <td className="">
                          <span className="rw g10">
                            <span className="it dsp" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#8c6bff", color: "#100c24", fontSize: "18px" }}>
                              l
                            </span>
                            <span className="col">
                              <span className="b">
                                Lumen
                              </span>
                              <span className="mut f12">
                                Light installation
                              </span>
                            </span>
                          </span>
                        </td>
                        <td className="">
                          1 live
                        </td>
                        <td className="num">
                          3,120
                        </td>
                        <td className="">
                          6 of 20 tours
                        </td>
                        <td className="">
                          <span className="cp sm ok">
                            Active
                          </span>
                        </td>
                        <td className="">
                          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="5" cy="12" r="1.500" />
                            <circle cx="12" cy="12" r="1.500" />
                            <circle cx="19" cy="12" r="1.500" />
                          </svg>
                        </td>
                      </tr>
                      <tr>
                        <td className="">
                          <span className="rw g10">
                            <span className="it dsp" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#ffc83a", color: "#100c24", fontSize: "18px" }}>
                              m
                            </span>
                            <span className="col">
                              <span className="b">
                                Măr Café
                              </span>
                              <span className="mut f12">
                                Café, Cotroceni
                              </span>
                            </span>
                          </span>
                        </td>
                        <td className="">
                          1 live, 1 scheduled
                        </td>
                        <td className="num">
                          1,940
                        </td>
                        <td className="">
                          No cap
                        </td>
                        <td className="">
                          <span className="cp sm ok">
                            Active
                          </span>
                        </td>
                        <td className="">
                          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="5" cy="12" r="1.500" />
                            <circle cx="12" cy="12" r="1.500" />
                            <circle cx="19" cy="12" r="1.500" />
                          </svg>
                        </td>
                      </tr>
                      <tr>
                        <td className="">
                          <span className="rw g10">
                            <span className="it dsp" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#c9cbe0", color: "#100c24", fontSize: "18px" }}>
                              p
                            </span>
                            <span className="col">
                              <span className="b">
                                Polar Market
                              </span>
                              <span className="mut f12">
                                Winter market
                              </span>
                            </span>
                          </span>
                        </td>
                        <td className="">
                          1 draft
                        </td>
                        <td className="num">
                          0
                        </td>
                        <td className="">
                          Not started
                        </td>
                        <td className="">
                          <span className="cp sm sky">
                            Invited
                          </span>
                        </td>
                        <td className="">
                          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="5" cy="12" r="1.500" />
                            <circle cx="12" cy="12" r="1.500" />
                            <circle cx="19" cy="12" r="1.500" />
                          </svg>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <section className="card" style={{ padding: "18px" }}>
                  <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                    <div className="col g2">
                      <h2 className="b f16">
                        House rules for partners
                      </h2>
                    </div>
                  </div>
                  <div className="rw jb f14" style={{ padding: "8px 0" }}>
                    Every partner quest needs approval
                    <span className="tg on" role="switch" aria-checked="true">
                      <i />
                    </span>
                  </div>
                  <div className="rw jb f14" style={{ padding: "8px 0" }}>
                    Partners see totals, never a fan
                    <span className="tg on" role="switch" aria-checked="true">
                      <i />
                    </span>
                  </div>
                  <div className="rw jb f14" style={{ padding: "8px 0" }}>
                    A prize must have a fallback
                    <span className="tg on" role="switch" aria-checked="true">
                      <i />
                    </span>
                  </div>
                  <div className="rw jb f14" style={{ padding: "8px 0" }}>
                    Partners can send pushes
                    <span className="tg" role="switch" aria-checked="false">
                      <i />
                    </span>
                  </div>
                </section>
              </div>
              <div className="card col g14" style={{ padding: "18px", borderColor: "#d4ff3a" }}>
                <div className="rw jb">
                  <span className="rw g10">
                    <span className="it dsp" style={{ width: "32px", height: "32px", borderRadius: "9px", background: "#ff5b3a", color: "#100c24", fontSize: "16px" }}>
                      b
                    </span>
                    <span className="col">
                      <span className="b f14">
                        Brisa sent a quest
                      </span>
                      <span className="mut f12">
                        Dana Marin, 21:58
                      </span>
                    </span>
                  </span>
                  <span className="cp sm busy">
                    In review
                  </span>
                </div>
                <div className="ph" style={{ height: "140px", borderRadius: "16px" }}>
                  <img src={media("5c18b59d7037565d226a890512a7f3ce.jpg")} alt="Friends dancing in the crowd" style={{ objectPosition: "center" }} />
                  <div className="scr" />
                  <span style={{ position: "absolute", left: "12px", top: "12px" }}>
                    <span className="cp glass">
                      <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
                      Daily
                    </span>
                  </span>
                  <span className="cp lime mono" style={{ position: "absolute", right: "12px", top: "12px" }}>
                    +40 XP
                  </span>
                  <h3 className="dsp f22" style={{ position: "absolute", left: "14px", right: "14px", bottom: "12px" }}>
                    Late show at the Lake Stage
                  </h3>
                </div>
                <div className="col g6 f13">
                  <div className="kv">
                    <span className="mut">
                      Proof
                    </span>
                    <span className="sb">
                      Live moment, 00:15, 90 seconds
                    </span>
                  </div>
                  <div className="kv">
                    <span className="mut">
                      Where
                    </span>
                    <span className="sb">
                      Lake Stage, within 60 m
                    </span>
                  </div>
                  <div className="kv">
                    <span className="mut">
                      Prize
                    </span>
                    <span className="sb">
                      A Brisa can for the first 50
                    </span>
                  </div>
                  <div className="kv">
                    <span className="mut">
                      When stock is out
                    </span>
                    <span className="sb">
                      25 points
                    </span>
                  </div>
                </div>
                <div className="col g8">
                  <div className="rw g10 f14 as">
                    <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                    <span className="f1">
                      Fits your house rules for partner quests
                    </span>
                  </div>
                  <div className="rw g10 f14 as">
                    <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                    <span className="f1">
                      Prize stock confirmed by Brisa, 50 cans
                    </span>
                  </div>
                  <div className="rw g10 f14 as">
                    <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#ffb020", color: "#100c24" }}>
                      <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 3l10 17H2zM12 10v4M12 17v.5" />
                      </svg>
                    </span>
                    <span className="f1">
                      Starts 15 minutes before the closing fireworks
                    </span>
                  </div>
                </div>
                <div className="fld">
                  <div className="inp md">
                    <span className="f1 dim">
                      Add a note for Brisa
                    </span>
                  </div>
                </div>
                <div className="rw g10">
                  <button type="button" className="bt sm grow">
                    Approve and schedule
                  </button>
                  <button type="button" className="bt sm sec">
                    Ask for changes
                  </button>
                </div>
                <Link className="f13 sb lime rw g4" href="/brand/new">
                  See it as Brisa built it
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
