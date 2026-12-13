import Link from "next/link";
import { media } from "@/lib/media";


// Short phones: the photo collage shrinks so the headline, the line under it and the fixed buttons all fit.
const WELCOME_FIT = `
.sq-wcol{width:342px;margin-left:auto !important;margin-right:auto !important}
.sq-wtxt{padding-bottom:150px}
@media (max-height:800px){.sq-wcol{zoom:.86}}
@media (max-height:760px){.sq-wcol{zoom:.76}}
@media (max-height:720px){.sq-wcol{zoom:.66}}
@media (max-height:670px){.sq-wcol{zoom:.54}}
@media (max-height:620px){.sq-wcol{zoom:.42}}
`;

// Design: design-ref/SqWelcomeM.dc.html (phone, 390)
export default function SqWelcomeM({ quests }: { quests: { id: string; title: string; xp: number; img: string }[] }) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "0px" }}>
      <div className="px" style={{ paddingTop: "28px" }}>
        <span className="rw g10">
          <span className="it" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#d4ff3a" }}>
            <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
            </svg>
          </span>
          <span className="dsp" style={{ fontSize: "22px", color: "#f7f3ea" }}>
            sidequest
          </span>
        </span>
      </div>
      <style>{WELCOME_FIT}</style>
      <div aria-hidden="true" className="sq-wcol" style={{ position: "relative", height: "336px", margin: "18px 24px 0" }}>
        <div style={{ position: "absolute", left: "0px", top: "0px", width: "210px", height: "150px", borderRadius: "22px", overflow: "hidden", transform: "rotate(-7deg)", border: "3px solid #100c24" }}>
          <img src={media(quests[0]?.img ?? "e9575a3c5d443b1db0065f1e03603cd6.jpg")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div className="scr" />
          <span className="cp lime mono" style={{ position: "absolute", right: "10px", top: "10px", padding: "5px 10px" }}>
            {quests[0] ? `+${quests[0].xp}` : ""}
          </span>
          <span className="dsp" style={{ position: "absolute", left: "14px", bottom: "12px", width: "117px", fontSize: "19px", lineHeight: "1.05" }}>
            {quests[0]?.title ?? ""}
          </span>
        </div>
        <div style={{ position: "absolute", left: "132px", top: "88px", width: "210px", height: "150px", borderRadius: "22px", overflow: "hidden", transform: "rotate(5deg)", border: "3px solid #100c24" }}>
          <img src={media(quests[1]?.img ?? "6bb9691d570bf979febfff993d731286.jpg")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div className="scr" />
          <span className="cp lime mono" style={{ position: "absolute", right: "10px", top: "10px", padding: "5px 10px" }}>
            {quests[1] ? `+${quests[1].xp}` : ""}
          </span>
          <span className="dsp" style={{ position: "absolute", right: "14px", textAlign: "right", bottom: "12px", width: "117px", fontSize: "19px", lineHeight: "1.05" }}>
            {quests[1]?.title ?? ""}
          </span>
        </div>
        <div style={{ position: "absolute", left: "0px", top: "170px", width: "210px", height: "150px", borderRadius: "22px", overflow: "hidden", transform: "rotate(-3deg)", border: "3px solid #100c24" }}>
          <img src={media(quests[2]?.img ?? "d46991bacc99889529115c308c554aa2.jpg")} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div className="scr" />
          <span className="cp lime mono" style={{ position: "absolute", right: "10px", top: "10px", padding: "5px 10px" }}>
            {quests[2] ? `+${quests[2].xp}` : ""}
          </span>
          <span className="dsp" style={{ position: "absolute", left: "14px", bottom: "12px", width: "117px", fontSize: "19px", lineHeight: "1.05" }}>
            {quests[2]?.title ?? ""}
          </span>
        </div>
      </div>
      <div className="px col g12 sq-wtxt">
        <h1 className="dsp f44" style={{ lineHeight: ".98" }}>
          Your reason to discover something new.
        </h1>
        <p className="mut f17">
          One small quest. One proof. One reward.
        </p>
      </div>
      <div className="mfoot colf">
        <Link className="bt full" href="/signup">
          Get started
        </Link>
        <Link className="tc sb f15" href="/login">
          I already have an account
        </Link>
      </div>
    </div>
  );
}
