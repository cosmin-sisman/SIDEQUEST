import Link from "next/link";
import { Ic } from "@/features/quests/parts";
import { SuccessBadge, SuccessDetails, successTitle } from "@/features/quests/views";
import type { SuccessView } from "@/features/quests/queries";

// Design: design-ref/SqSuccessM.dc.html (phone, 390). Content comes from features/quests/queries.ts loadSuccess().
export default function SqSuccessM(v: SuccessView) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#d4ff3a", color: "#100c24", paddingBottom: "132px" }}>
      <div aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "390px", height: "330px", pointerEvents: "none" }}>
        <span style={{ position: "absolute", left: "286px", top: "72px", width: "9px", height: "7px", borderRadius: "2px", background: "#ff5b3a", transform: "rotate(30deg)" }} />
        <span style={{ position: "absolute", left: "305px", top: "39px", width: "11px", height: "4px", borderRadius: "2px", background: "#8c6bff", transform: "rotate(10deg)" }} />
        <span style={{ position: "absolute", left: "127px", top: "104px", width: "12px", height: "7px", borderRadius: "2px", background: "#100c24", transform: "rotate(19deg)" }} />
        <span style={{ position: "absolute", left: "333px", top: "83px", width: "6px", height: "6px", borderRadius: "99px", background: "#ff5b3a" }} />
        <span style={{ position: "absolute", left: "40px", top: "87px", width: "11px", height: "4px", borderRadius: "2px", background: "#100c24", transform: "rotate(-12deg)" }} />
        <span style={{ position: "absolute", left: "23px", top: "143px", width: "6px", height: "6px", borderRadius: "99px", background: "#100c24" }} />
        <span style={{ position: "absolute", left: "195px", top: "55px", width: "6px", height: "6px", borderRadius: "99px", background: "#8c6bff" }} />
        <span style={{ position: "absolute", left: "26px", top: "75px", width: "10px", height: "5px", borderRadius: "2px", background: "#100c24", transform: "rotate(-17deg)" }} />
        <span style={{ position: "absolute", left: "352px", top: "229px", width: "12px", height: "6px", borderRadius: "2px", background: "#100c24", transform: "rotate(3deg)" }} />
      </div>
      <div className="px col g20" style={{ paddingTop: "64px" }}>
        <SuccessBadge v={v} />
        <h1 className="dsp f36 tc">{successTitle(v)}</h1>
        <SuccessDetails v={v} />
      </div>
      <div className="mfoot clear">
        <Link className="ib onl lg" href={v.quest.href} aria-label="Back to the quest">
          <Ic n="back" />
        </Link>
        <Link className="bt dark grow" href={v.next.href}>
          {v.next.label}
        </Link>
      </div>
    </div>
  );
}
