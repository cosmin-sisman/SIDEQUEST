import Link from "next/link";
import { Ico } from "@/features/home/icons";
import { Chips, DShell, Empty, Head, RowCard, TileCard } from "@/features/home/ui";
import type { QuestsData } from "@/features/home/queries";

// Design: design-ref/SqQuestsD.dc.html (desktop, 1440)
export default function SqQuestsD({ fan, event, forms, brands, prize, groups, total, filtered }: QuestsData) {
  return (
    <DShell active="Quests" title="Quests" sub={`${total} live at ${event.name}`} fan={fan}>
      <div className="col g24">
        <div className="rw g8 wr">
          <Chips chips={forms} />
          <span className="f1" />
          <Link className={"cp " + (prize.on ? "on" : "line")} href={prize.href}>
            <Ico k="i7" s={14} />
            {prize.label}
          </Link>
          <Chips chips={brands} off="line" size="" />
        </div>
        {groups.length ? (
          groups.map((g) => (
            <div key={g.form} className="col g12">
              <Head title={g.title} right={<span className="mut f13">{g.note || `${g.cards.length} live`}</span>} />
              <div className={g.form === "chain" || g.form === "season" ? "gr c3" : "gr c2"}>
                {g.cards.map((q) => (g.form === "chain" || g.form === "season" ? <TileCard key={q.id} q={q} h={200} /> : <RowCard key={q.id} q={q} meta />))}
              </div>
            </div>
          ))
        ) : (
          <Empty title={filtered ? "No quests match these filters" : "No quests are live yet"} text={filtered ? "Try another form or brand." : "Quests show up here when the organisers publish them."} href={filtered ? "/quests" : undefined} cta="Show all quests" />
        )}
      </div>
    </DShell>
  );
}
