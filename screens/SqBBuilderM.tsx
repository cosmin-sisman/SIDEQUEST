import Link from "next/link";
import { BuilderForm } from "@/features/brand/BuilderForm";
import { BrandTabBar } from "@/components/shell/BrandTabBar";
import { Ic, P } from "@/features/crew/ui";
import type { BBuilderProps } from "./SqBBuilderD";

// Design: design-ref/SqBBuilderM.dc.html (phone, 390)
export default function SqBBuilderM({ data }: BBuilderProps) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="mhd">
        <Link className="ib" href="/brand" aria-label="Close">
          <Ic d={P.x} />
        </Link>
        <span className="cp coral">{`New ${data.brand} quest`}</span>
      </div>
      <div className="px col g14" style={{ paddingTop: "16px" }}>
        <div className="col g6">
          <h1 className="dsp f30">Fill in the details</h1>
          <p className="mut f15">A few fields and a prize. The organizer does the rest.</p>
        </div>
        <BuilderForm data={data} />
      </div>
      <BrandTabBar active="Quests" />
    </div>
  );
}
