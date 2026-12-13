import Link from "next/link";
import { FanTabBar } from "@/components/shell/FanTabBar";
import { AlmostCard, Ico, PointsCard, Seg, TicketCard, TicketsEmpty, walletTabs } from "@/features/rewards/parts";
import type { WalletData } from "@/features/rewards/queries";

// Design: design-ref/SqWalletM.dc.html (phone, 390)
export default function SqWalletM(d: WalletData) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "100dvh", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="px" style={{ paddingTop: "24px" }}>
        <div className="rw jb g12">
          <h1 className="dsp f36">Rewards</h1>
          <Link className="ib" href="/history" aria-label="History">
            <Ico d="M4 12a8 8 0 1 0 2.500-5.800L4 8M4 4v4h4M12 8v4l3 2" />
          </Link>
        </div>
      </div>
      <div className="px col g14" style={{ paddingTop: "16px" }}>
        <PointsCard points={d.points} />
        <div className="rw g8">
          <Link className="cp lg sur f1" href="/levels" style={{ justifyContent: "center" }}>
            {d.level.name} level
          </Link>
          <Link className="cp lg sur f1" href="/badges" style={{ justifyContent: "center" }}>
            Badges
          </Link>
        </div>
        <Seg full items={walletTabs(d)} />
        {d.list.length ? d.list.map((t) => <TicketCard key={t.id} t={t} h={150} />) : <TicketsEmpty tab={d.tab} />}
        {d.almost.length ? (
          <>
            <div className="rw jb" style={{ alignItems: "flex-end" }}>
              <div className="col g2">
                <h2 className="dsp f22">Almost yours</h2>
              </div>
            </div>
            {d.almost.map((a) => (
              <AlmostCard key={a.key} a={a} />
            ))}
          </>
        ) : null}
      </div>
      <FanTabBar active="Rewards" />
    </div>
  );
}
