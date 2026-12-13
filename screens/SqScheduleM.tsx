import Link from "next/link";
import { FanTabBar } from "@/components/shell/FanTabBar";
import { Ico } from "@/features/home/icons";
import { Chips, Empty, M_STYLE, ShowRow } from "@/features/home/ui";
import type { ScheduleData } from "@/features/home/queries";

// Design: design-ref/SqScheduleM.dc.html (phone, 390)
export default function SqScheduleM({ days, stages, groups }: ScheduleData) {
  return (
    <div className="sqa sqm" style={M_STYLE}>
      <div className="mhd" style={{}}>
        <Link className="ib" href="/event" aria-label="Back">
          <Ico k="i13" s={20} />
        </Link>
        <span className="b f16">Schedule</span>
        <Link className="ib" href="/map" aria-label="Map">
          <Ico k="i26" s={20} />
        </Link>
      </div>
      {days.length ? (
        <div className="px" style={{ paddingTop: "18px" }}>
          <div className="sg full">
            {days.map((d) => (
              <Link key={d.href} className={d.on ? "on" : ""} href={d.href}>
                {d.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
      <div className="px rw g8" style={{ paddingTop: "12px", overflowX: "auto" }}>
        <Chips chips={stages} size="" />
      </div>
      <div className="px" style={{ paddingTop: "12px" }}>
        {groups.length ? (
          groups.map((g) => (
            <div key={g.stage} style={{ paddingBottom: "10px" }}>
              <span className="lab">{g.stage}</span>
              {g.rows.map((s) => (
                <ShowRow key={s.id} s={s} />
              ))}
            </div>
          ))
        ) : (
          <Empty title="No shows on this day" text="Pick another day or check back when the line-up is published." />
        )}
      </div>
      <FanTabBar active="Today" />
    </div>
  );
}
