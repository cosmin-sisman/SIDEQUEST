import Link from "next/link";
import { Ico, P, PrizeChip, PrizeEmpty, TicketStub } from "@/features/rewards/parts";
import type { PrizeData } from "@/features/rewards/queries";

// Design: design-ref/SqPrizeM.dc.html (phone, 390)
export default function SqPrizeM(d: PrizeData) {
  const t = d.ticket;
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "100dvh", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="mhd" style={{}}>
        <Link className="ib" href="/rewards" aria-label="Back">
          <Ico d={P.back} />
        </Link>
        {t ? <PrizeChip t={t} /> : <span className="b f16">Prize</span>}
      </div>
      <div className="px" style={{ paddingTop: "18px" }}>{t ? <TicketStub d={d} imgH="clamp(84px, 16dvh, 150px)" qr={188} /> : <PrizeEmpty />}</div>
      <div className="mfoot">
        {t?.status === "held" ? (
          <a className="bt sec" href={d.qrFile} download={`sidequest-${t.code}.svg`}>
            <Ico d={P.wallet} size={18} />
            Save ticket
          </a>
        ) : null}
        <Link className="bt grow" href="/rewards">
          Done
        </Link>
      </div>
    </div>
  );
}
