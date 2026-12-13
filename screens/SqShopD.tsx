import { FanSidebar } from "@/components/shell/FanSidebar";
import { DTop, Ico, P, PointsCard, ShopCard, ShopChips, ShopEmpty } from "@/features/rewards/parts";
import type { ShopData } from "@/features/rewards/queries";

// Design: design-ref/SqShopD.dc.html (desktop, 1440)
export default function SqShopD(d: ShopData) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "100vh" }}>
      <div className="dsh" style={{ minHeight: "100vh" }}>
        <FanSidebar active="Rewards" />
        <div style={{ minWidth: "0" }}>
          <DTop head={d} title="Shop" sub="Spend points on things you can hold" back="/rewards" />
          <div className="dcont">
            <div className="dcols">
              <div className="col g24" style={{ minWidth: "0" }}>
                <ShopChips cats={d.cats} active={d.active} />
                {d.items.length ? (
                  <div className="gr c3" style={{ gap: "16px" }}>
                    {d.items.map((i) => (
                      <ShopCard key={i.id} item={i} h={190} row />
                    ))}
                  </div>
                ) : (
                  <ShopEmpty />
                )}
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <PointsCard points={d.points} big />
                <div className="card" style={{ padding: "18px" }}>
                  <span className="b f16">How points work</span>
                  <div className="col g10" style={{ marginTop: "12px" }}>
                    <div className="rw g10 as f14">
                      <Ico size={16} stroke="#d4ff3a">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7.500l1.300 3 3.200.300-2.400 2.200.700 3.200-2.800-1.700-2.800 1.700.700-3.200-2.400-2.200 3.200-.300z" />
                      </Ico>
                      <span className="f1 mut">Every quest pays points and XP. Points are for spending.</span>
                    </div>
                    <div className="rw g10 as f14">
                      <Ico d={P.lock} size={16} stroke="#d4ff3a" />
                      <span className="f1 mut">Some items need a level. Spending never lowers your level.</span>
                    </div>
                    <div className="rw g10 as f14">
                      <Ico d={P.box} size={16} stroke="#d4ff3a" />
                      <span className="f1 mut">Stock is limited. An item is yours when you see the ticket.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
