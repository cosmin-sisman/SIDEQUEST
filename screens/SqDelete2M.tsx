import Link from "next/link";

import type { Account } from "@/features/auth/queries";
import { DeleteForm } from "@/features/auth/client";
import { deleteAccount } from "@/features/auth/actions";
// Design: design-ref/SqDelete2M.dc.html (phone, 390)
export default function SqDelete2M({ a }: { a: Account }) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "882px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/settings/delete" aria-label="Back">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <span className="b f16">
          Delete account
        </span>
        <span style={{ width: "44px" }} />
      </div>
      <div className="px col g16" style={{ paddingTop: "20px" }}>
        <div className="col g10">
          <span className="cp bad">
            Step 2 of 2
          </span>
          <h1 className="dsp f36">
            Confirm it is you
          </h1>
          <p className="mut f16">
            One last check, then your account is scheduled for deletion.
          </p>
        </div>
        <DeleteForm action={deleteAccount} reasons={["Too many notifications", "I do not go to events anymore", "I am worried about my data", "Something else"]} footClass="mfoot" />
        <div className="card rw g12 as" style={{ padding: "14px 16px", background: "rgba(255,90,90,.08)", borderColor: "rgba(255,90,90,.4)" }}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff5a5a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3l10 17H2zM12 10v4M12 17v.5" />
          </svg>
          <span className="f1 f14">
            {"You are signed out everywhere today. We erase everything on "}
            <span className="b">
              {a.deleteDate}
            </span>
            . Sign in before then to stop it.
          </span>
        </div>
      </div>
    </div>
  );
}
