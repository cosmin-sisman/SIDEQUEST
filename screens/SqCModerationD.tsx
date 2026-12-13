import { media } from "@/lib/media";
import { ConsoleSidebar } from "@/components/shell/ConsoleSidebar";

// Design: design-ref/SqCModerationD.dc.html (desktop, 1440)
export default function SqCModerationD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "949px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="csh" style={{ minHeight: "900px" }}>
        <ConsoleSidebar active="Moderation" />
        <div style={{ minWidth: "0" }}>
          <header className="ctop">
            <div className="col f1">
              <h1 className="dsp f26">
                Moderation
              </h1>
              <span className="mut f13">
                12 proofs wait for a person
              </span>
            </div>
            <span className="cp sur">
              Pass score 0.80
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h12" />
                <circle cx="16" cy="6" r="2" />
                <circle cx="8" cy="12" r="2" />
                <circle cx="18" cy="18" r="2" />
              </svg>
            </span>
          </header>
          <div className="ctabs">
            <span className="ctab on">
              Queue 12
            </span>
            <span className="ctab">
              Decided today 214
            </span>
            <span className="ctab">
              Appeals 2
            </span>
          </div>
          <div className="ccont col g20">
            <div className="gr c4">
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">
                    Waiting for a person
                  </span>
                </span>
                <span className="dsp f30">
                  12
                </span>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">
                    Median wait
                  </span>
                </span>
                <span className="dsp f30">
                  2 min
                </span>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">
                    Passed without a person
                  </span>
                  <span className="f12 sb ok rw g2">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 19V5M6 11l6-6 6 6" />
                    </svg>
                    0.8 pt
                  </span>
                </span>
                <span className="dsp f30">
                  96.2%
                </span>
              </div>
              <div className="kpi">
                <span className="rw jb">
                  <span className="mut f13 sb">
                    Decisions overturned
                  </span>
                </span>
                <span className="dsp f30">
                  1.8%
                </span>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 440px", gap: "20px", alignItems: "start" }}>
              <div className="col g12">
                <div className="rw jb">
                  <div className="sg sm">
                    <span className="on">
                      Waiting 12
                    </span>
                    <span className="">
                      Photos
                    </span>
                    <span className="">
                      Videos
                    </span>
                    <span className="">
                      Posts
                    </span>
                  </div>
                  <span className="mut f13">
                    Oldest first
                  </span>
                </div>
                <div className="gr c3" style={{ gap: "12px" }}>
                  <div className="card hid col sel" style={{ borderRadius: "18px" }}>
                    <div className="ph" style={{ height: "128px", borderRadius: "0" }}>
                      <img src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="A colourful mural on the corner of an old apartment block" style={{ objectPosition: "center" }} />
                      <span className="cp sm glass" style={{ position: "absolute", left: "8px", top: "8px" }}>
                        Photo
                      </span>
                      <span className="cp sm glass mono" style={{ position: "absolute", right: "8px", top: "8px" }}>
                        0.74
                      </span>
                    </div>
                    <span className="col g4" style={{ padding: "10px 12px 12px" }}>
                      <span className="b f13 el">
                        City murals
                      </span>
                      <span className="mut f12">
                        Mural only partly in frame
                      </span>
                    </span>
                  </div>
                  <div className="card hid col" style={{ borderRadius: "18px" }}>
                    <div className="ph" style={{ height: "128px", borderRadius: "0" }}>
                      <img src={media("b64e5fd53015bf683f4a55f0914b254b.jpg")} alt="Four friends in front of a light installation" style={{ objectPosition: "center" }} />
                      <span className="cp sm glass" style={{ position: "absolute", left: "8px", top: "8px" }}>
                        Photo
                      </span>
                      <span className="cp sm glass mono" style={{ position: "absolute", right: "8px", top: "8px" }}>
                        0.69
                      </span>
                    </div>
                    <span className="col g4" style={{ padding: "10px 12px 12px" }}>
                      <span className="b f13 el">
                        Team photo at Lumen
                      </span>
                      <span className="mut f12">
                        Found 3 faces, the team has 4
                      </span>
                    </span>
                  </div>
                  <div className="card hid col" style={{ borderRadius: "18px" }}>
                    <div className="ph" style={{ height: "128px", borderRadius: "0" }}>
                      <img src={media("5c18b59d7037565d226a890512a7f3ce.jpg")} alt="Friends dancing in the crowd" style={{ objectPosition: "center" }} />
                      <span className="cp sm glass" style={{ position: "absolute", left: "8px", top: "8px" }}>
                        Video
                      </span>
                      <span className="cp sm glass mono" style={{ position: "absolute", right: "8px", top: "8px" }}>
                        0.71
                      </span>
                    </div>
                    <span className="col g4" style={{ padding: "10px 12px 12px" }}>
                      <span className="b f13 el">
                        The light behind the stage
                      </span>
                      <span className="mut f12">
                        Too dark to see the installation
                      </span>
                    </span>
                  </div>
                  <div className="card hid col" style={{ borderRadius: "18px" }}>
                    <div className="ph" style={{ height: "128px", borderRadius: "0" }}>
                      <img src={media("e9575a3c5d443b1db0065f1e03603cd6.jpg")} alt="A flat white handed over the counter of a neighbourhood cafe" style={{ objectPosition: "center" }} />
                      <span className="cp sm glass" style={{ position: "absolute", left: "8px", top: "8px" }}>
                        Photo
                      </span>
                      <span className="cp sm glass mono" style={{ position: "absolute", right: "8px", top: "8px" }}>
                        0.55
                      </span>
                    </div>
                    <span className="col g4" style={{ padding: "10px 12px 12px" }}>
                      <span className="b f13 el">
                        Something new on your way
                      </span>
                      <span className="mut f12">
                        Looks like a photo of a screen
                      </span>
                    </span>
                  </div>
                  <div className="card hid col" style={{ borderRadius: "18px" }}>
                    <div className="ph" style={{ height: "128px", borderRadius: "0" }}>
                      <img src={media("60d974092cb3679d553581637a90e5b4.jpg")} alt="Pressed leaves and flowers on notebook pages" style={{ objectPosition: "center" }} />
                      <span className="cp sm glass" style={{ position: "absolute", left: "8px", top: "8px" }}>
                        Photo
                      </span>
                      <span className="cp sm glass mono" style={{ position: "absolute", right: "8px", top: "8px" }}>
                        0.77
                      </span>
                    </div>
                    <span className="col g4" style={{ padding: "10px 12px 12px" }}>
                      <span className="b f13 el">
                        Floralia herbarium
                      </span>
                      <span className="mut f12">
                        Species not recognised
                      </span>
                    </span>
                  </div>
                  <div className="card hid col" style={{ borderRadius: "18px" }}>
                    <div className="ph" style={{ height: "128px", borderRadius: "0" }}>
                      <img src={media("235719d3ae24b5b504b9c522c182c54a.jpg")} alt="A tunnel of glowing light tubes at night" style={{ objectPosition: "center" }} />
                      <span className="cp sm glass" style={{ position: "absolute", left: "8px", top: "8px" }}>
                        Post
                      </span>
                    </div>
                    <span className="col g4" style={{ padding: "10px 12px 12px" }}>
                      <span className="b f13 el">
                        #LumenAurora post
                      </span>
                      <span className="mut f12">
                        Post was taken down after 6 hours
                      </span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="card col g14" style={{ padding: "16px" }}>
                <div className="ph" style={{ height: "300px", borderRadius: "16px" }}>
                  <img src={media("d46991bacc99889529115c308c554aa2.jpg")} alt="A colourful mural on the corner of an old apartment block" style={{ objectPosition: "center" }} />
                  <span className="cp glass mono" style={{ position: "absolute", right: "12px", top: "12px" }}>
                    score 0.74, needs 0.80
                  </span>
                </div>
                <div className="rw g12">
                  <span className="av" aria-hidden="true" style={{ width: "40px", height: "40px", background: "#d4ff3a", fontSize: "16px" }}>
                    A
                  </span>
                  <span className="col f1">
                    <span className="b">
                      Ana, for City murals
                    </span>
                    <span className="mut f13">
                      Sent 3 minutes ago, 12 m from the wall
                    </span>
                  </span>
                  <span className="cp sm">
                    First time in review
                  </span>
                </div>
                <div className="col g8">
                  <div className="rw g10 f14 as">
                    <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                    <span className="f1">
                      Taken now, in the app, at the right place
                    </span>
                  </div>
                  <div className="rw g10 f14 as">
                    <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                    <span className="f1">
                      Not seen before from any account
                    </span>
                  </div>
                  <div className="rw g10 f14 as">
                    <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#ffb020", color: "#100c24" }}>
                      <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 3l10 17H2zM12 10v4M12 17v.5" />
                      </svg>
                    </span>
                    <span className="f1">
                      The mural is only partly in frame
                    </span>
                  </div>
                </div>
                <div className="col g8">
                  <button type="button" className="bt md full">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                    Approve
                  </button>
                  <div className="rw g8">
                    <button type="button" className="bt md sec grow">
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                        <circle cx="12" cy="13" r="3.5" />
                      </svg>
                      Ask for a retake
                    </button>
                    <button type="button" className="bt md dline grow">
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                      Reject
                    </button>
                  </div>
                </div>
                <span className="mut f12 tc">
                  Keys: A approve, T retake, R reject. The fan is told in under a minute.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
