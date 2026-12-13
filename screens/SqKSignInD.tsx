import { media } from "@/lib/media";
import { SignInForm } from "@/features/crew/SignInForm";
import { Logo } from "@/features/crew/ui";
import { CrewHints, ShiftCard, type KSignInProps } from "./SqKSignInM";

// Design: design-ref/SqKSignInD.dc.html (desktop, 1440)
export default function SqKSignInD({ event, shift, hints }: KSignInProps) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="fsh" style={{ minHeight: "100vh" }}>
        <div className="ph" style={{ borderRadius: "0", minHeight: "100vh", height: "100%" }}>
          <img src={media("b82bf6932c9405188e46d604117de882.jpg")} alt="A tray of street food passed over a counter" style={{ objectPosition: "center", position: "absolute", inset: 0 }} />
          <div className="scr full" />
          <div className="abs" style={{ left: "56px", top: "48px" }}>
            <Logo box={36} font={22} />
          </div>
          <div className="abs col g16" style={{ left: "56px", right: "56px", bottom: "56px" }}>
            <h1 className="dsp f64" style={{ maxWidth: "560px" }}>{`Crew at ${event}`}</h1>
            <p className="f20" style={{ maxWidth: "480px", color: "#d9d4ee" }}>
              Scan a fan, hand over the prize, keep the queue moving.
            </p>
          </div>
        </div>
        <div className="fpane">
          <div className="fbox">
            <div className="col g8">
              <h1 className="dsp f44">{shift ? "Your shift" : "Start your shift"}</h1>
              <p className="mut f16">{shift ? "You are signed in at this stand." : "Type the code of your stand and your own PIN."}</p>
            </div>
            {shift ? (
              <ShiftCard shift={shift} />
            ) : (
              <SignInForm otp={72}>
                <CrewHints hints={hints} />
              </SignInForm>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
