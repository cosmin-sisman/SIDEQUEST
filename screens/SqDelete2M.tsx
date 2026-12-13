import Link from "next/link";

// Design: design-ref/SqDelete2M.dc.html (phone, 390)
export default function SqDelete2M() {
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
        <div className="col g8">
          <span className="lab">
            Why are you leaving? It helps us fix things.
          </span>
          <div className="card">
            <div className="lr">
              <span className="rad">
                <i />
              </span>
              <span className="f1 ">
                Too many notifications
              </span>
            </div>
            <div className="lr">
              <span className="rad on">
                <i />
              </span>
              <span className="f1 b">
                I do not go to events anymore
              </span>
            </div>
            <div className="lr">
              <span className="rad">
                <i />
              </span>
              <span className="f1 ">
                I am worried about my data
              </span>
            </div>
            <div className="lr">
              <span className="rad">
                <i />
              </span>
              <span className="f1 ">
                Something else
              </span>
            </div>
          </div>
        </div>
        <div className="fld">
          <span className="lab">
            Type DELETE to continue
          </span>
          <div className="inp err">
            <span className="f1">
              DELETE
            </span>
          </div>
        </div>
        <div className="fld">
          <span className="lab">
            Code we sent to ana@example.com
          </span>
          <div className="inp">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
            </svg>
            <span className="f1">
              4 8 2 1 9 3
            </span>
          </div>
        </div>
        <div className="card rw g12 as" style={{ padding: "14px 16px", background: "rgba(255,90,90,.08)", borderColor: "rgba(255,90,90,.4)" }}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff5a5a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3l10 17H2zM12 10v4M12 17v.5" />
          </svg>
          <span className="f1 f14">
            {"You are signed out everywhere today. We erase everything on "}
            <span className="b">
              9 August
            </span>
            . Sign in before then to stop it.
          </span>
        </div>
      </div>
      <div className="mfoot">
        <Link className="bt sec" href="/profile">
          Cancel
        </Link>
        <Link className="bt danger grow" href="/settings/deleted">
          Delete my account
        </Link>
      </div>
    </div>
  );
}
