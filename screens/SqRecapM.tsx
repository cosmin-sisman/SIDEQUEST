import Link from "next/link";
import { Ico } from "@/features/friends/parts";
import { RecapPicture } from "@/features/friends/recapParts";
import { ShareButton } from "@/features/friends/ShareButton";
import type { RecapData } from "@/features/friends/queries";

// Design: design-ref/SqRecapM.dc.html (phone, 390)
export default function SqRecapM({ data }: { data: RecapData }) {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "844px", height: "844px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "132px" }}>
      <div className="px" style={{ paddingTop: "14px" }}>
        <div className="rw g6">
          <i className="f1" style={{ height: "3px", borderRadius: "9px", background: "#f7f3ea" }} />
          <i className="f1" style={{ height: "3px", borderRadius: "9px", background: "#f7f3ea" }} />
          <i className="f1" style={{ height: "3px", borderRadius: "9px", background: "#3a3368" }} />
          <i className="f1" style={{ height: "3px", borderRadius: "9px", background: "#3a3368" }} />
        </div>
      </div>
      <div className="mhd" style={{ paddingTop: "12px" }}>
        <Link className="ib" href="/profile" aria-label="Close">
          <Ico size={20} d="M6 6l12 12M18 6L6 18" />
        </Link>
        <span className="b f16">Your recap</span>
        <span style={{ width: "44px" }} />
      </div>
      <div className="px" style={{ paddingTop: "14px" }}>
        <RecapPicture data={data} h="clamp(320px, calc(100dvh - 330px), 520px)" />
        <p className="mut f13 tc" style={{ marginTop: "14px" }}>
          {data.line}. You post it only if you want to.
        </p>
      </div>
      <div className="mfoot">
        <span className="col ac g4">
          <ShareButton mode="copy" text={data.share} className="ib" label="Save" done="Saved to clipboard">
            <Ico size={20} d="M12 4v11M7 10l5 5 5-5M5 20h14" />
          </ShareButton>
          <span className="f11 mut">Save</span>
        </span>
        <span className="col ac g4">
          <ShareButton mode="message" text={data.share} className="ib" label="Message">
            <Ico size={20} d="M4 5h16v11H9l-5 4z" />
          </ShareButton>
          <span className="f11 mut">Message</span>
        </span>
        <ShareButton mode="share" text={data.share} title={`My ${data.eventName} recap`} className="bt grow">
          <Ico d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6" />
          Post it
        </ShareButton>
      </div>
    </div>
  );
}
