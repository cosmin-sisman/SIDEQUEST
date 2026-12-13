import Link from "next/link";
import { FanTabBar } from "@/components/shell/FanTabBar";
import { fmt } from "@/lib/levels";
import { Ico, P, ShopCard, ShopChips, ShopEmpty } from "@/features/rewards/parts";
import type { ShopData } from "@/features/rewards/queries";

// Design: design-ref/SqShopM.dc.html (phone, 390)
export default function SqShopM(d: ShopData) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "100dvh", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="mhd" style={{}}>
        <Link className="ib" href="/rewards" aria-label="Back">
          <Ico d={P.back} />
        </Link>
        <span className="b f16">Shop</span>
        <Link className="cp sur mono lg" href="/history?f=points">
          <span className="lime">{fmt(d.points)}</span>
          {" pts"}
        </Link>
      </div>
      <div className="px col g14" style={{ paddingTop: "18px" }}>
        <div style={{ marginRight: "-24px" }}>
          <ShopChips cats={d.cats} active={d.active} />
        </div>
        {d.items.length ? (
          <div className="gr c2" style={{ gap: "10px" }}>
            {d.items.map((i) => (
              <ShopCard key={i.id} item={i} h={130} />
            ))}
          </div>
        ) : (
          <ShopEmpty />
        )}
      </div>
      <FanTabBar active="Rewards" />
    </div>
  );
}
