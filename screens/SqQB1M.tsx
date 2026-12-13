import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqQB1M.dc.html (phone, 390)
export default function SqQB1M() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "1352px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="cmtop">
        <Link className="ib sm" href="/console/quests" aria-label="Close">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
        <div className="col f1">
          <span className="dsp f18 el">
            The light behind the stage
          </span>
          <span className="mut f12">
            Step 1 of 5, Basics
          </span>
        </div>
        <button type="button" className="ib sm line" aria-label="Preview">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>
      </div>
      <div style={{ padding: "12px 16px 0" }}>
        <div className="rw" style={{ gap: "5px" }}>
          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
          <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
        </div>
      </div>
      <div className="col g16" style={{ padding: "18px 16px" }}>
        <div className="col g6">
          <h1 className="dsp f28">
            What kind of quest is it?
          </h1>
          <p className="mut f14">
            The form decides how it plays.
          </p>
        </div>
        <div className="fld">
          <span className="lab">
            Form
          </span>
          <div className="gr c2" style={{ gap: "10px" }}>
            <div className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
                <span className="rad">
                  <i />
                </span>
              </div>
              <span className="b f15">
                Daily
              </span>
              <span className="mut f12">
                One a day, resets at midnight.
              </span>
            </div>
            <div className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4cd3ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
                </svg>
                <span className="rad">
                  <i />
                </span>
              </div>
              <span className="b f15">
                Weekly
              </span>
              <span className="mut f12">
                Monday to Sunday, progress adds up.
              </span>
            </div>
            <div className="card sel col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8c6bff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="6" cy="18" r="2.500" />
                  <circle cx="18" cy="6" r="2.500" />
                  <path d="M8.500 18H14a3.500 3.500 0 0 0 0-7h-4a3.500 3.500 0 0 1 0-7h5.500" />
                </svg>
                <span className="rad on">
                  <i />
                </span>
              </div>
              <span className="b f15">
                Chain
              </span>
              <span className="mut f12">
                Steps in order, one final prize.
              </span>
            </div>
            <div className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffc83a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />
                </svg>
                <span className="rad">
                  <i />
                </span>
              </div>
              <span className="b f15">
                Collection
              </span>
              <span className="mut f12">
                Any N of M, badges on the way.
              </span>
            </div>
            <div className="card col g8" style={{ padding: "14px", borderRadius: "18px" }}>
              <div className="rw jb">
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff5b3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8" />
                </svg>
                <span className="rad">
                  <i />
                </span>
              </div>
              <span className="b f15">
                Season
              </span>
              <span className="mut f12">
                A three-month pass with tiers.
              </span>
            </div>
          </div>
        </div>
        <div className="fld">
          <span className="lab">
            Name
          </span>
          <div className="inp on">
            <span className="f1">
              The light behind the stage
            </span>
          </div>
          <span className="f12 mut">
            Fans see this on the card. 26 of 40 characters.
          </span>
        </div>
        <div className="fld">
          <span className="lab">
            The story, in a line or two
          </span>
          <div className="inp area">
            <span className="f1">
              Something glows behind the Main Stage. Five steps get you close, and twenty of you get all the way in.
            </span>
          </div>
        </div>
        <div className="gr c2">
          <div className="fld">
            <span className="lab">
              Built for
            </span>
            <div className="inp">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M10 20v-6h4v6" />
              </svg>
              <span className="f1">
                Lumen, light installation
              </span>
            </div>
          </div>
          <div className="fld">
            <span className="lab">
              Belongs to
            </span>
            <div className="inp">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8" />
              </svg>
              <span className="f1">
                Aurora, chapter 2 of Aurora Summer
              </span>
            </div>
          </div>
        </div>
        <div className="gr c2">
          <div className="fld">
            <span className="lab">
              Opens
            </span>
            <div className="inp">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
              </svg>
              <span className="f1">
                Fri 9 July, 16:00
              </span>
            </div>
          </div>
          <div className="fld">
            <span className="lab">
              Closes
            </span>
            <div className="inp">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
              </svg>
              <span className="f1">
                Sun 11 July, 23:59
              </span>
            </div>
          </div>
        </div>
        <div className="fld">
          <span className="lab">
            Cover photo
          </span>
          <div className="card rw g12" style={{ padding: "10px" }}>
            <img className="th" src={media("235719d3ae24b5b504b9c522c182c54a.jpg")} alt="" style={{ width: "72px", height: "72px", borderRadius: "14px", objectPosition: "center" }} />
            <span className="col f1">
              <span className="b f14">
                lumen-tunnel.jpg
              </span>
              <span className="mut f12">
                Shown on the card, the quest page and the reward
              </span>
            </span>
            <button type="button" className="bt xs sec">
              Replace
            </button>
          </div>
        </div>
      </div>
      <div className="mfoot">
        <Link className="bt sec" href="/console/quests">
          Back
        </Link>
        <Link className="bt grow" href="/console/quests/new/steps">
          Continue
        </Link>
      </div>
    </div>
  );
}
