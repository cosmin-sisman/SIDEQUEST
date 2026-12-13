import { ConsoleSidebar } from "@/components/shell/ConsoleSidebar";

// Design: design-ref/SqCPlacesD.dc.html (desktop, 1440)
export default function SqCPlacesD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "1139px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="csh" style={{ minHeight: "900px" }}>
        <ConsoleSidebar active="Places" />
        <div style={{ minWidth: "0" }}>
          <header className="ctop">
            <div className="col f1">
              <h1 className="dsp f26">
                Places and zones
              </h1>
              <span className="mut f13">
                8 places, 11 tap posts, 1 needs attention
              </span>
            </div>
            <button type="button" className="bt md sec">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 16V4M7 9l5-5 5 5M5 20h14" />
              </svg>
              Import a site plan
            </button>
            <button type="button" className="bt md">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Add a place
            </button>
          </header>
          <div className="ccont col g20">
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 340px", gap: "20px", alignItems: "start" }}>
              <div className="rel hid" style={{ height: "430px", borderRadius: "22px", border: "1px solid #3a3368" }}>
                <svg aria-hidden="true" viewBox="0 0 700 430" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}>
                  <rect width="700" height="430" fill="#151031" />
                  <path d="M-10 129 C210 112 350 215 710 198" stroke="#221c47" strokeWidth="21" fill="none" />
                  <path d="M252 -10 C280 172 210 301 294 440" stroke="#221c47" strokeWidth="17" fill="none" />
                  <path d="M-10 335 C280 301 490 387 710 318" stroke="#1d1840" strokeWidth="11" fill="none" />
                  <path d="M518 129 C490 237 560 344 504 440" stroke="#1d1840" strokeWidth="10" fill="none" />
                  <ellipse cx="168.0" cy="116.10000000000001" rx="105.0" ry="55.9" fill="#ff5a5a" fillOpacity="0.16" stroke="#ff5a5a" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(0 168.0 116.10000000000001)" />
                  <ellipse cx="462.0" cy="86.0" rx="77.0" ry="43.0" fill="#ffb020" fillOpacity="0.16" stroke="#ffb020" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(0 462.0 86.0)" />
                  <ellipse cx="581.0" cy="240.8" rx="70.0" ry="47.3" fill="#3ddc84" fillOpacity="0.16" stroke="#3ddc84" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(0 581.0 240.8)" />
                  <ellipse cx="392.00000000000006" cy="313.9" rx="91.0" ry="47.3" fill="#3ddc84" fillOpacity="0.16" stroke="#3ddc84" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(0 392.00000000000006 313.9)" />
                  <ellipse cx="231.0" cy="283.8" rx="70.0" ry="38.699999999999996" fill="#ffb020" fillOpacity="0.16" stroke="#ffb020" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(0 231.0 283.8)" />
                  <ellipse cx="350.0" cy="180.6" rx="42.0" ry="30.1" fill="#8c6bff" fillOpacity="0.16" stroke="#8c6bff" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(0 350.0 180.6)" />
                  <ellipse cx="63.0" cy="344.0" rx="42.0" ry="30.1" fill="#3ddc84" fillOpacity="0.16" stroke="#3ddc84" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 5" transform="rotate(0 63.0 344.0)" />
                </svg>
                <span className="col ac g2 tc" style={{ position: "absolute", left: "24%", top: "27%", transform: "translate(-50%,-50%)" }}>
                  <span className="b f13 nw">
                    Main Stage
                  </span>
                </span>
                <span className="col ac g2 tc" style={{ position: "absolute", left: "66%", top: "20%", transform: "translate(-50%,-50%)" }}>
                  <span className="b f13 nw">
                    Small Stage
                  </span>
                </span>
                <span className="col ac g2 tc" style={{ position: "absolute", left: "83%", top: "56%", transform: "translate(-50%,-50%)" }}>
                  <span className="b f13 nw">
                    Forest Stage
                  </span>
                </span>
                <span className="col ac g2 tc" style={{ position: "absolute", left: "56%", top: "73%", transform: "translate(-50%,-50%)" }}>
                  <span className="b f13 nw">
                    Lake Stage
                  </span>
                </span>
                <span className="col ac g2 tc" style={{ position: "absolute", left: "33%", top: "66%", transform: "translate(-50%,-50%)" }}>
                  <span className="b f13 nw">
                    Food court
                  </span>
                </span>
                <span className="col ac g2 tc" style={{ position: "absolute", left: "50%", top: "42%", transform: "translate(-50%,-50%)" }}>
                  <span className="b f13 nw">
                    Lumen
                  </span>
                </span>
                <span className="col ac g2 tc" style={{ position: "absolute", left: "9%", top: "80%", transform: "translate(-50%,-50%)" }}>
                  <span className="b f13 nw">
                    Gate
                  </span>
                </span>
                <span className="cp glass" style={{ position: "absolute", left: "12px", top: "12px" }}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4" />
                  </svg>
                  Drag a zone to resize it
                </span>
                <div className="col g8" style={{ position: "absolute", right: "12px", top: "12px" }}>
                  <button type="button" className="ib glass sm" aria-label="Zoom in">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </button>
                  <button type="button" className="ib glass sm" aria-label="Zoom out">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14" />
                    </svg>
                  </button>
                </div>
              </div>
              <section className="card" style={{ padding: "18px" }}>
                <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                  <div className="col g2">
                    <h2 className="b f16">
                      Forest Stage
                    </h2>
                    <span className="mut f13">
                      Stage, 2 tap posts
                    </span>
                  </div>
                  <span className="cp sm ok">
                    Live
                  </span>
                </div>
                <div className="fld">
                  <span className="lab">
                    Zone radius
                  </span>
                  <div className="inp md">
                    <span className="f1">
                      50 m
                    </span>
                  </div>
                  <span className="f12 mut">
                    Fans inside this circle count as being here.
                  </span>
                </div>
                <div style={{ height: "10px" }} />
                <div className="fld">
                  <span className="lab">
                    Minimum time inside
                  </span>
                  <div className="inp md">
                    <span className="f1">
                      10 minutes
                    </span>
                  </div>
                </div>
                <div className="card rw g10" style={{ padding: "12px", marginTop: "12px", background: "rgba(255,176,32,.08)", borderColor: "rgba(255,176,32,.4)" }}>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffb020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3l10 17H2zM12 10v4M12 17v.5" />
                  </svg>
                  <span className="f1 f13">
                    Post 2 is at 14% battery. A crew lead was told at 21:50.
                  </span>
                </div>
                <div className="col g8" style={{ marginTop: "14px" }}>
                  <button type="button" className="bt sm sec full">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
                    </svg>
                    Print the codes
                  </button>
                  <button type="button" className="bt sm sec full">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 8.500a6 6 0 0 1 0 7M10 6a10 10 0 0 1 0 12M14 4a14 14 0 0 1 0 16" />
                    </svg>
                    Test a check-in
                  </button>
                </div>
              </section>
            </div>
            <div className="card" style={{ padding: "6px 8px" }}>
              <table className="tbl">
                <thead>
                  <tr>
                    <th className="">
                      Place
                    </th>
                    <th className="">
                      Check-in
                    </th>
                    <th className="">
                      Zone radius
                    </th>
                    <th className="">
                      Status
                    </th>
                    <th className="">
                      Used by
                    </th>
                    <th className="" />
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="">
                      <span className="rw g10">
                        <span className="col">
                          <span className="b">
                            Main Stage
                          </span>
                          <span className="mut f12">
                            Stage
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      Tap post
                    </td>
                    <td className="">
                      80 m
                    </td>
                    <td className="">
                      <span className="rw g6 f13 ok">
                        <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "currentColor", display: "block" }} />
                        4 posts online
                      </span>
                    </td>
                    <td className="">
                      3 quests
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
                        <span className="col">
                          <span className="b">
                            Small Stage
                          </span>
                          <span className="mut f12">
                            Stage
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      Tap post
                    </td>
                    <td className="">
                      50 m
                    </td>
                    <td className="">
                      <span className="rw g6 f13 ok">
                        <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "currentColor", display: "block" }} />
                        2 posts online
                      </span>
                    </td>
                    <td className="">
                      4 quests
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
                        <span className="col">
                          <span className="b">
                            Forest Stage
                          </span>
                          <span className="mut f12">
                            Stage
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      Tap post
                    </td>
                    <td className="">
                      50 m
                    </td>
                    <td className="">
                      <span className="rw g6 f13 busy">
                        <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "currentColor", display: "block" }} />
                        1 post at 14% battery
                      </span>
                    </td>
                    <td className="">
                      2 quests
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
                        <span className="col">
                          <span className="b">
                            Lake Stage
                          </span>
                          <span className="mut f12">
                            Stage
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      Tap post
                    </td>
                    <td className="">
                      60 m
                    </td>
                    <td className="">
                      <span className="rw g6 f13 ok">
                        <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "currentColor", display: "block" }} />
                        2 posts online
                      </span>
                    </td>
                    <td className="">
                      2 quests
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
                        <span className="col">
                          <span className="b">
                            Lumen
                          </span>
                          <span className="mut f12">
                            Installation
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      Tap post and zone
                    </td>
                    <td className="">
                      80 m
                    </td>
                    <td className="">
                      <span className="rw g6 f13 ok">
                        <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "currentColor", display: "block" }} />
                        Opens 22:30
                      </span>
                    </td>
                    <td className="">
                      2 quests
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
                        <span className="col">
                          <span className="b">
                            Brisa stand
                          </span>
                          <span className="mut f12">
                            Partner stand
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      Rotating code, crew scan
                    </td>
                    <td className="">
                      30 m
                    </td>
                    <td className="">
                      <span className="rw g6 f13 ok">
                        <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "currentColor", display: "block" }} />
                        2 crew on shift
                      </span>
                    </td>
                    <td className="">
                      2 quests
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
                        <span className="col">
                          <span className="b">
                            Food court
                          </span>
                          <span className="mut f12">
                            Area
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      Zone
                    </td>
                    <td className="">
                      70 m
                    </td>
                    <td className="">
                      <span className="rw g6 f13 ok">
                        <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "currentColor", display: "block" }} />
                        Ready
                      </span>
                    </td>
                    <td className="">
                      1 quest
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
                        <span className="col">
                          <span className="b">
                            Gate
                          </span>
                          <span className="mut f12">
                            Entrance
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className="">
                      Ticket scan
                    </td>
                    <td className="">
                      40 m
                    </td>
                    <td className="">
                      <span className="rw g6 f13 ok">
                        <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "currentColor", display: "block" }} />
                        6 lanes
                      </span>
                    </td>
                    <td className="">
                      1 quest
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
          </div>
        </div>
      </div>
    </div>
  );
}
