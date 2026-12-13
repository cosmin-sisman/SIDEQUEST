import Link from "next/link";

import { ProfileForm } from "@/features/auth/client";
import { saveSetup } from "@/features/auth/actions";
// Design: design-ref/SqSetupM.dc.html (phone, 390)
export default function SqSetupM({ fan }: { fan: { first_name: string; last_name: string | null; city: string | null; colour: string; birthday?: string | null } }) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="px" style={{ paddingTop: "20px" }}>
        <div className="rw g14">
          <Link className="ib" href="/verify" aria-label="Back">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </Link>
          <div className="f1">
            <div className="rw" style={{ gap: "5px" }}>
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
            </div>
          </div>
          <span className="mut f13 sb">
            1 of 4
          </span>
        </div>
        <div className="col g8" style={{ marginTop: "24px" }}>
          <h1 className="dsp f36">
            What should we call you?
          </h1>
          <p className="mut f16">
            Friends see your first name and your colour. Nothing else.
          </p>
        </div>
        <ProfileForm action={saveSetup} fan={fan} submit="Continue" footClass="mfoot" />
      </div>
    </div>
  );
}
