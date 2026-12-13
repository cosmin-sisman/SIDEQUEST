import Link from "next/link";
import { BuilderForm } from "@/features/brand/BuilderForm";
import type { BuilderData } from "@/features/brand/queries";
import { Ic, P } from "@/features/crew/ui";

export type BBuilderProps = { data: BuilderData };

// Design: design-ref/SqBBuilderD.dc.html (desktop, 1440)
export default function SqBBuilderD({ data }: BBuilderProps) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "1063px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="ftop">
        <span className="rw g12">
          <Link className="ib sm line" href="/brand" aria-label="Close">
            <Ic d={P.x} size={16} />
          </Link>
          <span className="it dsp f16" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#ff5b3a", color: "#100c24" }}>
            {data.brand.slice(0, 1).toLowerCase()}
          </span>
          <span className="col">
            <span className="b f14">{`New ${data.brand} quest`}</span>
            <span className="mut f12">{`For ${data.eventName}`}</span>
          </span>
        </span>
        <span className="rw g24">
          <span className="rw g8 f14 sb ">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#f7f3ea", color: "#100c24" }}>1</span>
            Details and prize
          </span>
          <span className="rw g8 f14 sb mut">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#262050", color: "#a9a3c9" }}>2</span>
            Approval by the organizer
          </span>
        </span>
        <Link className="bt md sec" href="/brand">
          Cancel
        </Link>
      </div>
      <BuilderForm data={data} wide />
    </div>
  );
}
