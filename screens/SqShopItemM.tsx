import Link from "next/link";
import { media } from "@/lib/media";
import { fmt } from "@/lib/levels";
import { RedeemForm } from "@/features/rewards/client";
import { Ico, ItemInfo, P, itemBlocker } from "@/features/rewards/parts";
import type { ShopItemData } from "@/features/rewards/queries";

// Design: design-ref/SqShopItemM.dc.html (phone, 390)
export default function SqShopItemM(d: ShopItemData) {
  const block = itemBlocker(d);
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "100dvh", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: block ? "168px" : "132px" }}>
      <div className="rel">
        <div className="ph" style={{ height: "clamp(170px, 30dvh, 340px)", borderRadius: "0" }}>
          <img src={media(d.item.img)} alt="" style={{ objectPosition: "center" }} />
        </div>
        <div className="abs" style={{ left: "0", right: "0", top: "0" }}>
          <div className="mhd" style={{}}>
            <Link className="ib glass" href="/shop" aria-label="Back">
              <Ico d={P.back} />
            </Link>
            <span className="cp glass mono">{fmt(d.points)} pts</span>
          </div>
        </div>
      </div>
      <div className="rel" style={{ marginTop: "-36px", background: "#100c24", borderRadius: "30px 30px 0 0", padding: "24px 24px 0" }}>
        <ItemInfo d={d} />
      </div>
      <RedeemForm wrap="mfoot" reward={d.item.id} label={`Get it for ${fmt(d.item.cost)} points`} canBuy={!block} reason={block} />
    </div>
  );
}
