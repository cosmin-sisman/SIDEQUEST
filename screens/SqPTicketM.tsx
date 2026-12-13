import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqPTicketM.dc.html (phone, 390)
export default function SqPTicketM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/today" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
        <span className="cp">
          Step 2 of 4
        </span>
      </div>
      <div className="px col g8" style={{ paddingTop: "18px" }}>
        <h1 className="dsp f30">
          Link your Aurora ticket
        </h1>
        <p className="mut f15">
          So the gate knows you when you arrive.
        </p>
      </div>
      <div className="px" style={{ paddingTop: "20px" }}>
        <div className="col g14">
          <div className="sg full">
            <span className="">
              Scan the ticket
            </span>
            <span className="on">
              Type the order number
            </span>
          </div>
          <div className="fld">
            <span className="lab">
              Order number
            </span>
            <div className="inp on">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8a2 2 0 0 0 0 4v5h18v-5a2 2 0 0 1 0-4V5H3zM14 5v12" />
              </svg>
              <span className="f1">
                AUR-58213
              </span>
            </div>
          </div>
          <div className="tk">
            <div className="rw g14" style={{ padding: "16px 18px" }}>
              <img className="th" src={media("efc9028b23b228ad7b7f5589abdc6095.jpg")} alt="" style={{ width: "56px", height: "56px", borderRadius: "14px", objectPosition: "center 80%" }} />
              <span className="col f1">
                <span className="dsp f22">
                  Aurora, 3-day pass
                </span>
                <span className="f13 sb" style={{ opacity: ".65" }}>
                  9 to 11 July, general access
                </span>
              </span>
            </div>
            <div className="dotl" />
            <div className="rw jb" style={{ padding: "12px 18px 16px" }}>
              <span className="col">
                <span className="f12 sb" style={{ opacity: ".6" }}>
                  Name on the ticket
                </span>
                <span className="b">
                  Ana Ionescu
                </span>
              </span>
              <span className="col ae">
                <span className="f12 sb" style={{ opacity: ".6" }}>
                  Order
                </span>
                <span className="mono">
                  AUR-58213
                </span>
              </span>
            </div>
          </div>
          <div className="col g10">
            <div className="rw g10">
              <span className="it" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <span className="f15 f1">
                The ticket is valid
              </span>
            </div>
            <div className="rw g10">
              <span className="it" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <span className="f15 f1">
                The name matches your profile
              </span>
            </div>
            <div className="rw g10">
              <span className="it" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <span className="f15 f1">
                Not linked to another account
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="mfoot">
        <Link className="bt grow" href="/outcome/success">
          Link this ticket
        </Link>
      </div>
    </div>
  );
}
