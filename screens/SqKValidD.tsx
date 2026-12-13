import Link from "next/link";
import { CrewTop } from "@/features/crew/CrewTop";
import { Ic, P } from "@/features/crew/ui";
import { UndoForm, ValidBody, type KValidProps } from "./SqKValidM";

// Design: design-ref/SqKValidD.dc.html (desktop, 1440)
export default function SqKValidD({ ticket, stand }: KValidProps) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "905px", background: "#100c24", color: "#f7f3ea", display: "flex", flexDirection: "column" }}>
      <CrewTop active="Scan" stand={stand} />
      <div style={{ flex: 1, padding: "24px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "28px", background: "#d4ff3a" }}>
        <ValidBody ticket={ticket} stand={stand} big />
        <div className="rw g12">
          <Link className="bt dark" href="/crew/scan">
            <Ic d={P.scan} />
            Next scan
          </Link>
          <UndoForm code={ticket.code} className="bt md ghost" />
        </div>
      </div>
    </div>
  );
}
