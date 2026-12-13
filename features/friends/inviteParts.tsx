import { Ico } from "@/features/friends/parts";
import { ShareButton } from "@/features/friends/ShareButton";
import type { InviteData } from "@/features/friends/queries";

const SHARE_TEXT = "Play SIDEQUEST with me. Join with my link:";

export function InviteCode({ data }: { data: InviteData }) {
  return (
    <div className="card cream col ac g10" style={{ padding: "20px", borderRadius: "26px" }}>
      <span aria-label="QR code of your invite link" role="img" style={{ width: "min(180px, 26dvh)", height: "min(180px, 26dvh)", display: "block" }} dangerouslySetInnerHTML={{ __html: data.qr }} />
      <span className="mono f17" style={{ wordBreak: "break-all", textAlign: "center" }}>{data.shown}</span>
      <span className="mono f13" style={{ opacity: 0.7 }}>code {data.code}</span>
    </div>
  );
}

export function InviteButtons({ data }: { data: InviteData }) {
  return (
    <div className="rw g10">
      <ShareButton mode="copy" text={SHARE_TEXT} url={data.url} className="bt grow">
        <Ico d="M8 8h12v12H8zM16 8V4H4v12h4" />
        Copy the link
      </ShareButton>
      <ShareButton mode="share" text={SHARE_TEXT} url={data.url} title="SIDEQUEST invite" className="ib lg" label="Share">
        <Ico size={20} d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6" />
      </ShareButton>
      <ShareButton mode="message" text={SHARE_TEXT} url={data.url} className="ib lg" label="Message">
        <Ico size={20} d="M4 5h16v11H9l-5 4z" />
      </ShareButton>
    </div>
  );
}

export function InviteReward() {
  return (
    <div className="card" style={{ padding: "14px 16px" }}>
      <div className="rw g12">
        <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#ffc83a", color: "#100c24" }}>
          <Ico size={22} d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
        </span>
        <span className="col f1">
          <span className="b">100 points for you, 100 for them</span>
          <span className="mut f13">Paid when your friend finishes a first quest. Up to 10 friends a season.</span>
        </span>
      </div>
    </div>
  );
}

export function InviteList({ data }: { data: InviteData }) {
  const n = data.invites.length;
  return (
    <>
      <span className="lab">
        Your invites{n ? `, ${n} joined` : ""}
      </span>
      <div className="card">
        {n === 0 ? (
          <div className="lr">
            <span className="mut f14">Nobody joined with your code yet. Send the link to the first friend.</span>
          </div>
        ) : null}
        {data.invites.map((i) => (
          <div key={i.id} className="lr">
            <span className="av" aria-hidden="true" style={{ width: "40px", height: "40px", background: i.colour, fontSize: "16px" }}>
              {i.initials}
            </span>
            <span className="col f1">
              <span className="b">{i.name}</span>
              <span className="mut f13">{i.line}</span>
            </span>
            {i.bonus > 0 ? <span className="mono lime f14">+{i.bonus}</span> : i.finished ? <span className="cp ok">done</span> : null}
          </div>
        ))}
      </div>
    </>
  );
}
