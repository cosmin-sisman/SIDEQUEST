import { redeemCode } from "./actions";
import { Ic, P } from "./ui";

/** Manual entry of a ticket code (same action as the camera). */
export function CodeForm({ md = false }: { md?: boolean }) {
  return (
    <form action={redeemCode} className="rw g8" style={{ flex: 1, minWidth: 0 }}>
      <label className={"inp f1" + (md ? " md" : " md")} style={{ minWidth: 0 }}>
        <Ic d={P.scan} stroke="#a9a3c9" size={16} />
        <input className="f1 mono" name="code" placeholder="ABC-DEF" autoCapitalize="characters" autoComplete="off" spellCheck={false} required aria-label="Ticket code" style={{ textTransform: "uppercase", width: "100%" }} />
      </label>
      <button type="submit" className="bt sm sec">
        Check
      </button>
    </form>
  );
}
