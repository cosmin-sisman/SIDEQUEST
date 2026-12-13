import Link from "next/link";
import { undoRedeem } from "@/features/crew/actions";
import type { StandData, TicketView } from "@/features/crew/queries";
import { Ic, P } from "@/features/crew/ui";

export type KValidProps = { ticket: NonNullable<TicketView>; stand: StandData };

export function ValidBody({ ticket, stand, big }: KValidProps & { big?: boolean }) {
  const icon = big ? "clamp(72px, 13vh, 120px)" : "clamp(64px, 11dvh, 96px)";
  return (
    <div className="col ac tc g14">
      <span className="it" style={{ width: icon, height: icon, borderRadius: "99px", background: "#100c24" }}>
        <Ic d={P.check} size={big ? 56 : 44} stroke="#d4ff3a" sw={3} />
      </span>
      <h1 className={big ? "dsp f64" : "dsp f40"} style={{ color: "#100c24" }}>{`Hand over: ${ticket.reward}`}</h1>
      <p className="f16 sb" style={{ color: "#100c24", opacity: ".75" }}>
        Valid ticket. It is now marked as used.
      </p>
      <div className="card rw g12" style={{ padding: "12px 14px", background: "rgba(16,12,36,.1)", borderColor: "transparent", width: "100%", maxWidth: "380px" }}>
        <span className="av" aria-hidden="true" style={{ width: "44px", height: "44px", background: "#100c24", color: "#d4ff3a", fontSize: "18px" }}>
          {ticket.firstName.slice(0, 1).toUpperCase()}
        </span>
        <span className="col f1 as" style={{ minWidth: 0, textAlign: "left" }}>
          <span className="b ink">{ticket.firstName}</span>
          <span className="f13 sb ink el" style={{ opacity: ".7" }}>
            {ticket.quest ?? (ticket.source === "shop" ? "Bought in the shop" : "Prize ticket")}
          </span>
        </span>
        <span className="mono f13 ink">{ticket.code}</span>
      </div>
      <div className="rw g10">
        {ticket.stockLeft !== null ? <span className="cp dark mono">{`${ticket.stockLeft} left`}</span> : null}
        <span className="cp onl">{`${stand.scansToday} today`}</span>
      </div>
    </div>
  );
}

export function UndoForm({ code, className }: { code: string; className: string }) {
  return (
    <form action={undoRedeem} style={{ display: "contents" }}>
      <input type="hidden" name="code" value={code} />
      <button type="submit" className={className} style={{ color: "#100c24" }}>
        <Ic d={P.undo} />
        Undo, wrong item
      </button>
    </form>
  );
}

// Design: design-ref/SqKValidM.dc.html (phone, 390)
export default function SqKValidM({ ticket, stand }: KValidProps) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#d4ff3a", color: "#100c24", paddingBottom: "172px", display: "flex", flexDirection: "column" }}>
      <div className="col jc" style={{ flex: 1, padding: "24px 24px 0" }}>
        <ValidBody ticket={ticket} stand={stand} />
      </div>
      <div className="mfoot colf clear">
        <Link className="bt full dark" href="/crew/scan">
          <Ic d={P.scan} />
          Next scan
        </Link>
        <UndoForm code={ticket.code} className="bt full ghost" />
      </div>
    </div>
  );
}
