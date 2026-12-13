import Link from "next/link";
import type { StandData, TicketView } from "@/features/crew/queries";
import { hhmm, Ic, P } from "@/features/crew/ui";

export type KInvalidProps = { code: string; reason: string; ticket: TicketView; stand: StandData };

function explain({ code, reason, ticket, stand }: KInvalidProps) {
  if (reason === "already_redeemed" && ticket) {
    const where = ticket.stand && ticket.stand === stand.crew.standCode ? "at this stand" : ticket.stand ? `at stand ${ticket.stand}` : "at another stand";
    return {
      line: "This ticket was already used.",
      first: { t: `Used at ${hhmm(ticket.redeemedAt)}, ${where}`, s: ticket.redeemedBy ? `Scanned by ${ticket.redeemedBy}` : "Already collected" },
      say: "This one was already picked up. Check your rewards for other tickets.",
    };
  }
  if (reason === "expired" && ticket) {
    return {
      line: "This ticket has expired.",
      first: { t: ticket.expiresAt ? `The hold ended at ${hhmm(ticket.expiresAt)}` : "The hold ended", s: `${ticket.reward} went back in stock` },
      say: "The hold ran out, so the prize went back to the others. Points and XP stay with you.",
    };
  }
  return {
    line: "This code is not a ticket we know.",
    first: { t: "Code not found", s: code || "No code was read" },
    say: "Open the ticket from Rewards in the app and show the code again.",
  };
}

export function InvalidBody(p: KInvalidProps & { big?: boolean }) {
  const e = explain(p);
  const icon = p.big ? "clamp(72px, 13vh, 120px)" : "clamp(64px, 11dvh, 96px)";
  return (
    <div className="col ac tc g14" style={{ width: "100%" }}>
      <span className="it" style={{ width: icon, height: icon, borderRadius: "99px", background: "#ff5a5a" }}>
        <Ic d={P.x} size={p.big ? 56 : 44} stroke="#100c24" sw={3} />
      </span>
      <h1 className={p.big ? "dsp f64" : "dsp f40"}>Do not hand over</h1>
      <p className="mut f16">{e.line}</p>
      <div className="card" style={{ width: "100%", maxWidth: "440px", textAlign: "left" }}>
        <div className="lr">
          <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ff5a5a" }}>
            <Ic d={P.clock} size={20} />
          </span>
          <span className="col f1">
            <span className="b">{e.first.t}</span>
            <span className="mut f13">{e.first.s}</span>
          </span>
        </div>
        {p.ticket ? (
          <div className="lr">
            <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#f7f3ea" }}>
              <Ic d={P.person} size={20} />
            </span>
            <span className="col f1">
              <span className="b">{p.ticket.reward}</span>
              <span className="mut f13">{`${p.ticket.firstName}, ${p.ticket.code}`}</span>
            </span>
          </div>
        ) : null}
        <div className="lr">
          <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ffc83a" }}>
            <Ic d={P.chat} size={20} />
          </span>
          <span className="col f1">
            <span className="b">What to say</span>
            <span className="mut f13">{e.say}</span>
          </span>
        </div>
      </div>
    </div>
  );
}

// Design: design-ref/SqKInvalidM.dc.html (phone, 390)
export default function SqKInvalidM(p: KInvalidProps) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#2a0f1c", color: "#f7f3ea", paddingBottom: "172px", display: "flex", flexDirection: "column" }}>
      <div className="col jc" style={{ flex: 1, padding: "24px 24px 0" }}>
        <InvalidBody {...p} />
      </div>
      <div className="mfoot colf" style={{ background: "linear-gradient(to top,#2a0f1c 62%,rgba(42,15,28,0))" }}>
        <Link className="bt full" href="/crew/scan">
          <Ic d={P.scan} />
          Scan again
        </Link>
        <Link className="bt full sec" href="/crew/station">
          <Ic d={P.stand} />
          Open the stand
        </Link>
      </div>
    </div>
  );
}
