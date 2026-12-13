import Link from "next/link";
import { Ico } from "@/features/home/icons";
import { DShell } from "@/features/home/ui";
import { SearchResults } from "@/features/home/SearchResults";
import type { SearchData } from "@/features/home/queries";

// Design: design-ref/SqSearchD.dc.html (desktop, 1440)
export default function SqSearchD(d: SearchData) {
  return (
    <DShell active="Quests" title="Search" sub={d.q ? `${d.count} ${d.count === 1 ? "result" : "results"} for "${d.q}"` : "Quests, places, artists and prizes"} fan={d.fan} q={d.q}>
      <div className="col g24">
        {d.suggested.length ? (
          <div className="col g10">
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
        <SearchResults d={d} cols />
      </div>
    </DShell>
  );
}
