import Link from "next/link";
import { FanSidebar } from "@/components/shell/FanSidebar";
import { ShareButton } from "@/features/rewards/client";
import { Clock, DTop, Ico, P, PrizeChip, PrizeEmpty, TicketStub, prizeCopy } from "@/features/rewards/parts";
import { clock, type PrizeData } from "@/features/rewards/queries";

// Design: design-ref/SqPrizeD.dc.html (desktop, 1440)
export default function SqPrizeD(d: PrizeData) {
  const t = d.ticket;
  const c = t ? prizeCopy(t) : null;
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "100vh" }}>
      <div className="dsh" style={{ minHeight: "100vh" }}>
        <FanSidebar active="Rewards" />
        <div style={{ minWidth: "0" }}>
          <DTop head={d} title="Prize" back="/rewards" />
          <div className="dcont">
            {t && c ? (
              <div style={{ display: "grid", gridTemplateColumns: "400px minmax(0,1fr)", gap: "40px", alignItems: "center" }}>
                <TicketStub d={d} imgH="clamp(110px, 20vh, 190px)" qr={200} big />
                <div className="col g16">
                  <div className="col g8">
                    <PrizeChip t={t} />
                    <h2 className="dsp f40">{c.title}</h2>
                    <p className="mut f16">{t.description ?? c.line}</p>
                  </div>
                  <div className="card">
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                        <Ico d={P.qr} />
                      </span>
                      <span className="col f1">
                        <span className="b">{t.status === "redeemed" ? "A crew member scanned the code" : "A crew member scans the code"}</span>
                        <span className="mut f13">It works once</span>
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ffc83a" }}>
                        <Clock />
                      </span>
                      <span className="col f1">
                        <span className="b">
                          {t.status === "held" ? (t.expiresAt ? `Held for you until ${clock(t.expiresAt)}` : "Held for you") : t.status === "redeemed" ? "Collected" : "The hold ran out"}
                        </span>
                        <span className="mut f13">{t.status === "held" ? "After that it goes back to the drop" : c.line}</span>
                      </span>
                    </div>
                    <div className="lr">
                      <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
                        <Ico d={P.wallet} />
                      </span>
                      <span className="col f1">
                        <span className="b">Works offline</span>
                        <span className="mut f13">Save the ticket to your phone, it opens without signal</span>
                      </span>
                    </div>
                  </div>
                  <div className="rw g12">
                    {t.status === "held" ? (
                      <>
                        <a className="bt sec" href={d.qrFile} download={`sidequest-${t.code}.svg`}>
                          <Ico d={P.wallet} size={18} />
                          Save ticket
                        </a>
                        <ShareButton className="bt sec" path={`/rewards/ticket?id=${t.id}`} title={t.name}>
                          <Ico d={P.send} size={18} />
                        </ShareButton>
                      </>
                    ) : null}
                    <Link className="bt grow" href="/rewards">
                      Done
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ maxWidth: "520px" }}>
                <PrizeEmpty />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
