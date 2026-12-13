import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqPTicketD.dc.html (desktop, 1440)
export default function SqPTicketD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="ftop">
        <Link href="/today">
          <span className="rw g10">
            <span className="it" style={{ width: "32px", height: "32px", borderRadius: "9px", background: "#d4ff3a" }}>
              <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
              </svg>
            </span>
            <span className="dsp" style={{ fontSize: "20px", color: "#f7f3ea" }}>
              sidequest
            </span>
          </span>
        </Link>
        <span className="rw g12">
          <span className="b f16">
            Road to Aurora
          </span>
          <span className="cp">
            Step 2 of 4
          </span>
        </span>
        <Link className="ib" href="/today" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "400px minmax(0,640px)", gap: "32px", justifyContent: "center", alignItems: "start", padding: "48px 40px 64px" }}>
        <div className="col g16">
          <div className="ph" style={{ height: "210px" }}>
            <img src={media("12661d3ba2c5607d8aea93b57a2a384c.jpg")} alt="The festival gate at dusk, wrapped in string lights" style={{ objectPosition: "center" }} />
            <div className="scr" />
            <span className="cp glass" style={{ position: "absolute", left: "14px", top: "14px" }}>
              Step 2 of 4
            </span>
            <span className="cp lime mono" style={{ position: "absolute", right: "14px", top: "14px" }}>
              +250 XP
            </span>
            <div className="col g4" style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px" }}>
              <span className="f13" style={{ color: "#d9d4ee" }}>
                Chain quest
              </span>
              <h2 className="dsp f26">
                Road to Aurora
              </h2>
            </div>
          </div>
          <div className="card" style={{ padding: "18px" }}>
            <span className="b f16">
              What counts
            </span>
            <div className="col g10" style={{ marginTop: "12px" }}>
              <div className="rw g10 as f14">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span className="f1 mut">
                  One ticket links to one account.
                </span>
              </div>
              <div className="rw g10 as f14">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span className="f1 mut">
                  The name on the ticket has to match your profile.
                </span>
              </div>
              <div className="rw g10 as f14">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span className="f1 mut">
                  Resold tickets move with a transfer from the first owner.
                </span>
              </div>
            </div>
          </div>
          <div className="card" style={{ padding: "12px 14px" }}>
            <Link className="rw g12" href="/help">
              <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.400-1 1-1 1.700M12 17v.5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">
                  Something not working?
                </span>
                <span className="mut f13">
                  See other ways to prove this step
                </span>
              </span>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
        <div className="modal col g24">
          <div className="col g8">
            <h1 className="dsp f36">
              Link your Aurora ticket
            </h1>
            <p className="mut f16">
              So the gate knows you when you arrive.
            </p>
          </div>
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
          <div className="rw g12">
            <Link className="bt grow" href="/outcome/success">
              Link this ticket
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
