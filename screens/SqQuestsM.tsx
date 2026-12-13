import Link from "next/link";
import { FanTabBar } from "@/components/shell/FanTabBar";
import { Ico } from "@/features/home/icons";
import { Chips, Empty, Head, M_STYLE, RowCard, TileCard } from "@/features/home/ui";
import type { QuestsData } from "@/features/home/queries";

// Design: design-ref/SqQuestsM.dc.html (phone, 390)
export default function SqQuestsM({ forms, brands, prize, groups, filtered }: QuestsData) {
  return (
    <div className="sqa sqm" style={M_STYLE}>
      <div className="px" style={{ paddingTop: "24px" }}>
        <div className="rw jb g12">
          <h1 className="dsp f36">Quests</h1>
          <Link className="ib" href="/search" aria-label="Search">
            <Ico k="i8" s={20} />
          </Link>
        </div>
      </div>
      <div className="px" style={{ paddingTop: "16px" }}>
        <div style={{ marginRight: "-24px" }}>
          <div className="rw g8" style={{ overflowX: "auto" }}>
            <Chips chips={forms} />
          </div>
        </div>
      </div>
      <div className="px rw g8 wr" style={{ paddingTop: "12px" }}>
        <Link className={"cp " + (prize.on ? "on" : "line")} href={prize.href}>
          <Ico k="i7" s={14} />
          {prize.label}
        </Link>
        <Chips chips={brands} off="line" size="" />
      </div>
      {groups.length ? (
        groups.map((g) => (
          <div key={g.form} className="px col g10" style={{ paddingTop: "22px" }}>
            <Head title={g.title} right={<span className="mut f13">{g.note || `${g.cards.length} live`}</span>} />
            {g.cards.map((q) => (g.form === "season" ? <TileCard key={q.id} q={q} h={180} size="f26" /> : <RowCard key={q.id} q={q} meta />))}
          </div>
        ))
      ) : (
        <div className="px" style={{ paddingTop: "22px" }}>
          <Empty title={filtered ? "No quests match these filters" : "No quests are live yet"} text={filtered ? "Try another form or brand." : "Quests show up here when the organisers publish them."} href={filtered ? "/quests" : undefined} cta="Show all quests" />
        </div>
      )}
      <FanTabBar active="Quests" />
    </div>
  );
}
