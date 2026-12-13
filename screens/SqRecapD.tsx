import Link from "next/link";
import { FanSidebar } from "@/components/shell/FanSidebar";
import { Ico, BACK, DTopTools } from "@/features/friends/parts";
import { RecapPicture, RecapRows } from "@/features/friends/recapParts";
import { ShareButton } from "@/features/friends/ShareButton";
import type { RecapData } from "@/features/friends/queries";

// Design: design-ref/SqRecapD.dc.html (desktop, 1440)
export default function SqRecapD({ data }: { data: RecapData }) {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "100vh" }}>
      <div className="dsh" style={{ minHeight: "100vh" }}>
        <FanSidebar active="Profile" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <Link className="ib" href="/profile" aria-label="Back">
              <Ico size={20} d={BACK} />
            </Link>
            <div className="col f1">
              <h1 className="dsp f32">Your recap</h1>
              <span className="mut f14">{data.tag}</span>
            </div>
            <DTopTools top={data.top} />
          </header>
          <div className="dcont">
            <div style={{ display: "grid", gridTemplateColumns: "minmax(320px, 480px) minmax(0,1fr)", gap: "36px", alignItems: "center" }}>
              <RecapPicture data={data} h="clamp(380px, calc(100vh - 190px), 600px)" />
              <div className="col g16">
                <div className="col g8">
                  <h2 className="dsp f40">Your {data.eventName}, in one picture</h2>
                  <p className="mut f16">Made from the quests you finished. Share it or keep it.</p>
                </div>
                <RecapRows data={data} />
                <div className="rw g10">
                  <ShareButton mode="copy" text={data.share} className="bt sec" done="Saved to clipboard">
                    <Ico d="M12 4v11M7 10l5 5 5-5M5 20h14" />
                    Save
                  </ShareButton>
                  <ShareButton mode="message" text={data.share} className="bt sec">
                    <Ico d="M4 5h16v11H9l-5 4z" />
                    Message
                  </ShareButton>
                  <ShareButton mode="share" text={data.share} title={`My ${data.eventName} recap`} className="bt grow">
                    <Ico d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6" />
                    Post it
                  </ShareButton>
                </div>
                <p className="mut f13">You post it only if you want to. Friends in the photos are asked first.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
