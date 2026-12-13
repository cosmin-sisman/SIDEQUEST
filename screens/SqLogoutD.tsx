import Link from "next/link";

import type { Account } from "@/features/auth/queries";
import { LogoutButton } from "@/features/auth/ui";
// Design: design-ref/SqLogoutD.dc.html (desktop, 1440)
export default function SqLogoutD({ a }: { a: Account }) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="abs" style={{ left: "40px", top: "28px" }}>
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
      </div>
      <div style={{ minHeight: "900px", display: "flex", alignItems: "center", justifyContent: "center", padding: "96px 40px 64px" }}>
        <div style={{ width: "100%", maxWidth: "480px" }}>
          <div className="modal">
            <div className="col g8">
              <h2 className="dsp f28">
                Log out of sidequest?
              </h2>
              <p className="mut f15">
                Your prizes and progress stay in your account. Your streak only keeps going if you play today.
              </p>
            </div>
            <div className="card rw g12" style={{ padding: "12px 14px", marginTop: "16px" }}>
              <span className="av" aria-hidden="true" style={{ width: "40px", height: "40px", background: a.colour, fontSize: "16px" }}>
                {a.letter}
              </span>
              <span className="col f1">
                <span className="b">
                  {a.firstName}
                </span>
                <span className="mut f13">
                  {a.email}
                </span>
              </span>
              <span className="cp sm">
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
                </svg>
                {a.streakText}
              </span>
            </div>
            <div className="rw g12" style={{ marginTop: "22px" }}>
              <Link className="bt grow md" href="/profile">
                Stay signed in
              </Link>
              <LogoutButton className="bt sec md" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
