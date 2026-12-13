import Link from "next/link";
import { CrewTop } from "@/features/crew/CrewTop";
import { Ic, P } from "@/features/crew/ui";
import { InvalidBody, type KInvalidProps } from "./SqKInvalidM";

// Design: design-ref/SqKInvalidD.dc.html (desktop, 1440)
export default function SqKInvalidD(p: KInvalidProps) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "905px", background: "#100c24", color: "#f7f3ea", display: "flex", flexDirection: "column" }}>
      <CrewTop active="Scan" stand={p.stand} />
      <div style={{ flex: 1, padding: "24px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "28px", background: "#2a0f1c" }}>
        <InvalidBody {...p} big />
        <div className="rw g12">
          <Link className="bt" href="/crew/scan">
            <Ic d={P.scan} />
            Scan again
          </Link>
          <Link className="bt sec" href="/crew/station">
            <Ic d={P.stand} />
            Open the stand
          </Link>
        </div>
      </div>
    </div>
  );
}
