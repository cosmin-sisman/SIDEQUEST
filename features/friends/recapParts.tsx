import { media } from "@/lib/media";
import { fmt } from "@/lib/levels";
import { Ico } from "@/features/friends/parts";
import type { RecapData } from "@/features/friends/queries";

/** The recap picture: photos of the fan's quests with the numbers on top. `h` keeps it inside the viewport. */
export function RecapPicture({ data, h }: { data: RecapData; h: string }) {
  const pics = data.pics.length ? data.pics : [null];
  const cells = [0, 1, 2, 3].map((i) => pics[i % pics.length]);
  return (
    <div className="rel hid" style={{ height: h, borderRadius: "26px", background: "#1b1638" }}>
      <div className="gr c2" style={{ gap: "4px", height: "100%", gridTemplateRows: "1fr 1fr" }}>
        {cells.map((p, i) => (
          <img key={i} src={media(p)} alt="" style={{ width: "100%", height: "100%", minHeight: 0, objectFit: "cover" }} />
        ))}
      </div>
      <div className="col g12" style={{ position: "absolute", left: "7%", right: "7%", top: "50%", transform: "translateY(-50%)", background: "#100c24", borderRadius: "22px", padding: "18px" }}>
        <span className="rw g8 f13 sb">
          <span className="it" style={{ width: "24px", height: "24px", borderRadius: "7px", background: "#d4ff3a", color: "#100c24" }}>
            <Ico size={14} d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
          </span>
          {data.tag}
        </span>
        <span className="dsp f30">{data.headline}</span>
        <div className="rw jb" style={{ marginTop: "4px" }}>
          {data.stats.map((s) => (
            <span key={s.label} className="col">
              <span className="mono f28">{fmt(s.n)}</span>
              <span className="mut f12">{s.label}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const ICONS: Record<string, React.ReactNode> = {
  quests: <path d="M3 18h18M5 18V9l7-4 7 4v9M9 18v-5h6v5" />,
  badges: (
    <>
      <circle cx="12" cy="15" r="5" />
      <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
    </>
  ),
  friends: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
    </>
  ),
  prizes: <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />,
  rank: <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />,
};

export function RecapRows({ data }: { data: RecapData }) {
  return (
    <div className="card">
      {data.rows.map((r) => (
        <div key={r.icon} className="lr">
          <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: r.colour }}>
            <Ico size={20}>{ICONS[r.icon]}</Ico>
          </span>
          <span className="col f1">
            <span className="b">{r.title}</span>
            <span className="mut f13">{r.sub}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
