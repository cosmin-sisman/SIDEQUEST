import Link from "next/link";
import { media } from "@/lib/media";
import { dayLabel, hhmm, Ic, P } from "@/features/crew/ui";
import { MomentPanel, nextSet, PastMoments, Sets, type AHomeProps } from "./SqAHomeD";

// Design: design-ref/SqAHomeM.dc.html (phone, 390)
export default function SqAHomeM({ a }: AHomeProps) {
  const set = nextSet(a);
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "32px" }}>
      <div className="ph" style={{ height: "clamp(160px, 28dvh, 260px)", borderRadius: "0 0 26px 26px" }}>
        <img src={media(set?.img)} alt="" style={{ objectPosition: "center 30%" }} />
        <div className="scr" />
        <Link className="ib glass sm" href="/logout" aria-label="Sign out" style={{ position: "absolute", right: "14px", top: "14px" }}>
          <Ic d={P.out} />
        </Link>
        <div className="col g4" style={{ position: "absolute", left: "18px", right: "18px", bottom: "14px" }}>
          <h1 className="dsp f40">{a.artist}</h1>
          <span className="f14" style={{ color: "#d9d4ee" }}>
            {set?.startsAt ? `${set.stage ?? "Stage"}, ${dayLabel(set.startsAt)} ${hhmm(set.startsAt)}` : `${a.day} at ${a.eventName}`}
          </span>
        </div>
      </div>
      <div className="px col g14" style={{ paddingTop: "16px" }}>
        <MomentPanel a={a} />
        <section className="card" style={{ padding: "16px" }}>
          <h2 className="b f16" style={{ marginBottom: "6px" }}>Earlier moments</h2>
          <PastMoments a={a} />
        </section>
        <section className="card" style={{ padding: "16px" }}>
          <h2 className="b f16" style={{ marginBottom: "6px" }}>Your sets</h2>
          <Sets a={a} />
        </section>
      </div>
    </div>
  );
}
