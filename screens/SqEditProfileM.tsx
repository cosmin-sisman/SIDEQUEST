import Link from "next/link";

import type { Account } from "@/features/auth/queries";
import { ProfileForm } from "@/features/auth/client";
import { saveProfile } from "@/features/auth/actions";
// Design: design-ref/SqEditProfileM.dc.html (phone, 390)
export default function SqEditProfileM({ a }: { a: Account }) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "851px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd" style={{  }}>
        <Link className="ib" href="/settings" aria-label="Back">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <span className="b f16">
          Edit profile
        </span>
        <span style={{ width: "44px" }} />
      </div>
      <div className="px col g16" style={{ paddingTop: "20px" }}>
        <ProfileForm action={saveProfile} fan={{ first_name: a.firstName === "You" ? "" : a.firstName, last_name: a.lastName, city: a.city, colour: a.colour, birthday: a.birthday }} email={a.email} edit submit="Save changes" footClass="mfoot" />
        <div className="card" style={{ padding: "16px" }}>
          <span className="lab">
            What friends see
          </span>
          <div className="rw g12" style={{ marginTop: "10px" }}>
            <span className="av" aria-hidden="true" style={{ width: "44px", height: "44px", background: a.colour, fontSize: "18px" }}>
              {a.letter}
            </span>
            <span className="col f1">
              <span className="b">
                {a.firstName}
              </span>
              <span className="mut f13">
                {`${a.level.name}, ${a.badgeCount} badges`}
              </span>
            </span>
            <span className="cp sm">
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="15" r="5" />
                <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
              </svg>
              {a.level.name}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
