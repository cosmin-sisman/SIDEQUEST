import Link from "next/link";
import { SignInForm } from "@/features/crew/SignInForm";
import { SignOutButton } from "@/features/crew/parts";
import { Ic, Logo, P } from "@/features/crew/ui";

export type KSignInProps = {
  event: string;
  shift: { name: string; role: string; stand: string; standCode: string } | null;
  hints: { name: string; role: string; code: string; pin: string }[] | null;
};

export function CrewHints({ hints }: { hints: KSignInProps["hints"] }) {
  if (!hints) return null;
  return (
    <div className="sq-demo" style={{ marginTop: "20px" }}>
      Demo stands:{" "}
      {hints.length
        ? hints.map((h, i) => (
            <span key={h.code + h.pin}>
              {i ? ", " : ""}
              <b>{h.code}</b> PIN <b>{h.pin}</b> ({h.name})
            </span>
          ))
        : "none seeded yet."}
    </div>
  );
}

export function ShiftCard({ shift }: { shift: NonNullable<KSignInProps["shift"]> }) {
  return (
    <div className="col g14" style={{ marginTop: "24px" }}>
      <div className="card rw g12" style={{ padding: "12px 14px" }}>
        <span className="av" aria-hidden="true" style={{ width: "40px", height: "40px", background: "#ffc83a", fontSize: "16px" }}>
          {shift.name.slice(0, 1).toUpperCase()}
        </span>
        <span className="col f1">
          <span className="b">{`${shift.name}, ${shift.role === "crew_lead" ? "stand lead" : "crew"}`}</span>
          <span className="mut f13">{`${shift.stand}, ${shift.standCode}`}</span>
        </span>
        <span className="cp sm ok">Can scan and hand out</span>
      </div>
      <Link className="bt full" href="/crew/scan">
        <Ic d={P.scan} />
        Back to scanning
      </Link>
      <SignOutButton className="bt sec full" />
    </div>
  );
}

// Design: design-ref/SqKSignInM.dc.html (phone, 390)
export default function SqKSignInM({ shift, hints }: KSignInProps) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd">
        <Logo box={30} font={19} />
        <span className="cp vio">Crew</span>
      </div>
      <div className="px" style={{ paddingTop: "clamp(16px, 4dvh, 36px)" }}>
        <div className="col g8">
          <h1 className="dsp f36">{shift ? "Your shift" : "Start your shift"}</h1>
          <p className="mut f16">{shift ? "You are signed in at this stand." : "Type the code of your stand and your own PIN."}</p>
        </div>
        {shift ? (
          <ShiftCard shift={shift} />
        ) : (
          <SignInForm otp={62} footer>
            <CrewHints hints={hints} />
          </SignInForm>
        )}
      </div>
    </div>
  );
}
