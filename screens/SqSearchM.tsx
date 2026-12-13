import Link from "next/link";
import { Ico } from "@/features/home/icons";
import { M_STYLE, SearchField } from "@/features/home/ui";
import { SearchResults } from "@/features/home/SearchResults";
import type { SearchData } from "@/features/home/queries";

// Design: design-ref/SqSearchM.dc.html (phone, 390)
export default function SqSearchM(d: SearchData) {
  return (
    <div className="sqa sqm" style={{ ...M_STYLE, paddingBottom: "36px" }}>
      <div className="rw g10" style={{ padding: "20px 24px 0" }}>
        <Link className="ib" href="/quests" aria-label="Back">
          <Ico k="i13" s={20} />
        </Link>
        <div className="f1">
          <SearchField q={d.q} />
        </div>
      </div>
      {d.suggested.length ? (
        <div className="px col g10" style={{ paddingTop: "18px" }}>
          <span className="lab">Suggested</span>
          <div className="rw g8 wr">
            {d.suggested.map((c) => (
              <Link key={c.label} className={"cp " + (c.on ? "on" : "sur")} href={c.href}>
                <Ico k="i15" s={14} />
                {c.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
      <div className="px col g10" style={{ paddingTop: "22px" }}>
        <SearchResults d={d} />
      </div>
    </div>
  );
}
