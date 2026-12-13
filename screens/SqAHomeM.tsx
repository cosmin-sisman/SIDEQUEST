import { media } from "@/lib/media";

// Design: design-ref/SqAHomeM.dc.html (phone, 390)
export default function SqAHomeM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "1105px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "36px" }}>
      <div className="cmtop">
        <img className="th" src={media("e01756abdc9db142b2eb2148fd27e6a7.jpg")} alt="" style={{ width: "36px", height: "36px", borderRadius: "11px", objectPosition: "center" }} />
        <div className="col f1">
          <span className="dsp f20 el">
            Tonight
          </span>
          <span className="mut f12 el">
            Saturday at Aurora
          </span>
        </div>
        <button type="button" className="ib sm line" aria-label="Alerts">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
          </svg>
        </button>
      </div>
      <div className="col g16" style={{ padding: "16px" }}>
        <div className="ph" style={{ height: "230px" }}>
          <img src={media("e01756abdc9db142b2eb2148fd27e6a7.jpg")} alt="An artist with a guitar on a small stage" style={{ objectPosition: "center 30%" }} />
          <div className="scr" />
          <span className="cp glass" style={{ position: "absolute", left: "14px", top: "14px" }}>
            <span className="live red" />
            On stage in 12 minutes
          </span>
          <div className="col g6" style={{ position: "absolute", left: "18px", right: "18px", bottom: "16px" }}>
            <h1 className="dsp f40">
              Luna Vale
            </h1>
            <span className="f15" style={{ color: "#d9d4ee" }}>
              Small Stage, 21:30 to 22:15
            </span>
          </div>
        </div>
        <div className="card lime col g12" style={{ padding: "18px" }}>
          <span className="f13 sb rw g6">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
            </svg>
            Your live moment
          </span>
          <span className="dsp f26">
            Catch the new song
          </span>
          <span className="f14 sb">
            Press it when you start the song. Fans in the crowd have 90 seconds to catch it with their phone. It pays double XP.
          </span>
          <button type="button" className="bt dark full">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 4l13 8-13 8z" />
            </svg>
            Start the moment
          </button>
          <span className="f12 sb tc" style={{ opacity: ".7" }}>
            Works once per set. The sound desk can press it too.
          </span>
        </div>
        <section className="card" style={{ padding: "18px" }}>
          <div className="rw jb g12" style={{ marginBottom: "14px" }}>
            <div className="col g2">
              <h2 className="b f16">
                Last night
              </h2>
              <span className="mut f13">
                Forest Stage, Friday
              </span>
            </div>
          </div>
          <div className="rw jb" style={{ padding: "10px 0" }}>
            <span className="col">
              <span className="b f14">
                Caught the moment
              </span>
              <span className="mut f12">
                Out of about 1,900 in the crowd
              </span>
            </span>
            <span className="mono f22 lime">
              1,204
            </span>
          </div>
          <div className="rw jb" style={{ padding: "10px 0", borderTop: "1px solid #2a2450" }}>
            <span className="col">
              <span className="b f14">
                Had not planned to see you
              </span>
              <span className="mut f12">
                A quest sent them over
              </span>
            </span>
            <span className="mono f22 lime">
              57%
            </span>
          </div>
          <div className="rw jb" style={{ padding: "10px 0", borderTop: "1px solid #2a2450" }}>
            <span className="col">
              <span className="b f14">
                Saved you after the set
              </span>
              <span className="mut f12">
                They get your next show first
              </span>
            </span>
            <span className="mono f22 lime">
              312
            </span>
          </div>
        </section>
        <section className="card" style={{ padding: "18px" }}>
          <div className="rw jb g12" style={{ marginBottom: "14px" }}>
            <div className="col g2">
              <h2 className="b f16">
                After the set
              </h2>
            </div>
          </div>
          <div className="col g10">
            <div className="rw g12">
              <span className="it" style={{ width: "36px", height: "36px", borderRadius: "11px", background: "#4cd3ff", color: "#100c24" }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5h16v11H9l-5 4z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">
                  Say thanks to everyone who caught it
                </span>
                <span className="mut f12">
                  One message, sent by the organizer
                </span>
              </span>
              <span className="tg on" role="switch" aria-checked="true">
                <i />
              </span>
            </div>
            <div className="rw g12">
              <span className="it" style={{ width: "36px", height: "36px", borderRadius: "11px", background: "#ffc83a", color: "#100c24" }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">
                  Drop 10 signed setlists
                </span>
                <span className="mut f12">
                  First ten at the merch table
                </span>
              </span>
              <span className="tg" role="switch" aria-checked="false">
                <i />
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
