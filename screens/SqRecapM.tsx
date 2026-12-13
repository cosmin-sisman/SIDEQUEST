import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqRecapM.dc.html (phone, 390)
export default function SqRecapM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="px" style={{ paddingTop: "14px" }}>
        <div className="rw g6">
          <i className="f1" style={{ height: "3px", borderRadius: "9px", background: "#f7f3ea" }} />
          <i className="f1" style={{ height: "3px", borderRadius: "9px", background: "#f7f3ea" }} />
          <i className="f1" style={{ height: "3px", borderRadius: "9px", background: "#3a3368" }} />
          <i className="f1" style={{ height: "3px", borderRadius: "9px", background: "#3a3368" }} />
        </div>
      </div>
      <div className="mhd" style={{ paddingTop: "12px" }}>
        <Link className="ib" href="/profile" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
        <span className="b f16">
          Your recap
        </span>
        <span style={{ width: "44px" }} />
      </div>
      <div className="px" style={{ paddingTop: "14px" }}>
        <div className="rel hid" style={{ height: "520px", borderRadius: "26px" }}>
          <div className="gr c2" style={{ gap: "4px", height: "100%" }}>
            <img src={media("efc9028b23b228ad7b7f5589abdc6095.jpg")} alt="" style={{ width: "100%", height: "258px", objectFit: "cover" }} />
            <img src={media("b64e5fd53015bf683f4a55f0914b254b.jpg")} alt="" style={{ width: "100%", height: "258px", objectFit: "cover" }} />
            <img src={media("5c18b59d7037565d226a890512a7f3ce.jpg")} alt="" style={{ width: "100%", height: "258px", objectFit: "cover" }} />
            <img src={media("e01756abdc9db142b2eb2148fd27e6a7.jpg")} alt="" style={{ width: "100%", height: "258px", objectFit: "cover" }} />
          </div>
          <div className="col g12" style={{ position: "absolute", left: "7%", right: "7%", top: "50%", transform: "translateY(-50%)", background: "#100c24", borderRadius: "22px", padding: "18px" }}>
            <span className="rw g8 f13 sb">
              <span className="it" style={{ width: "24px", height: "24px", borderRadius: "7px", background: "#d4ff3a", color: "#100c24" }}>
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
                </svg>
              </span>
              Aurora, 3 days
            </span>
            <span className="dsp f30">
              We saw more than we planned.
            </span>
            <div className="rw jb" style={{ marginTop: "4px" }}>
              <span className="col">
                <span className="mono f28">
                  14
                </span>
                <span className="mut f12">
                  quests
                </span>
              </span>
              <span className="col">
                <span className="mono f28">
                  3
                </span>
                <span className="mut f12">
                  new artists
                </span>
              </span>
              <span className="col">
                <span className="mono f28">
                  2
                </span>
                <span className="mut f12">
                  new friends
                </span>
              </span>
            </div>
          </div>
        </div>
        <p className="mut f13 tc" style={{ marginTop: "14px" }}>
          You post it only if you want to.
        </p>
      </div>
      <div className="mfoot">
        <span className="col ac g4">
          <button type="button" className="ib" aria-label="Save">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
            </svg>
          </button>
          <span className="f11 mut">
            Save
          </span>
        </span>
        <span className="col ac g4">
          <button type="button" className="ib" aria-label="Message">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 5h16v11H9l-5 4z" />
            </svg>
          </button>
          <span className="f11 mut">
            Message
          </span>
        </span>
        <button type="button" className="bt grow">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6" />
          </svg>
          Post it
        </button>
      </div>
    </div>
  );
}
