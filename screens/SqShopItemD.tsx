import { media } from "@/lib/media";
import { fmt } from "@/lib/levels";
import { FanSidebar } from "@/components/shell/FanSidebar";
import { RedeemForm } from "@/features/rewards/client";
import { DTop, ItemInfo, itemBlocker } from "@/features/rewards/parts";
import type { ShopItemData } from "@/features/rewards/queries";

// Design: design-ref/SqShopItemD.dc.html (desktop, 1440)
export default function SqShopItemD(d: ShopItemData) {
  const block = itemBlocker(d);
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "100vh" }}>
      <div className="dsh" style={{ minHeight: "100vh" }}>
        <FanSidebar active="Rewards" />
        <div style={{ minWidth: "0" }}>
          <DTop head={d} title="Shop" back="/shop" />
          <div className="dcont">
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "36px", alignItems: "start" }}>
              <div className="ph" style={{ height: "clamp(320px, calc(100vh - 150px), 560px)" }}>
                <img src={media(d.item.img)} alt="" style={{ objectPosition: "center" }} />
              </div>
              <div className="col g20">
                <ItemInfo d={d} big />
                <RedeemForm wrap="rw" reward={d.item.id} label={`Get it for ${fmt(d.item.cost)} points`} canBuy={!block} reason={block} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
