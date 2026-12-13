import Link from "next/link";
import { Chips, DShell, Empty, ShowRow } from "@/features/home/ui";
import type { ScheduleData } from "@/features/home/queries";

// Design: design-ref/SqScheduleD.dc.html (desktop, 1440)
export default function SqScheduleD({ fan, event, days, stages, groups, rows, dayLabel }: ScheduleData) {
  return (
    <DShell active={event.name} title="Schedule" sub={`${event.name}${dayLabel ? `, ${dayLabel}` : ""}. ${rows.length} ${rows.length === 1 ? "show" : "shows"}`} fan={fan}>
      <div className="col g24">
        <div className="rw g16 wr">
          {days.length ? (
            <div className="sg">
              {days.map((d) => (
                <Link key={d.href} className={d.on ? "on" : ""} href={d.href}>
                  {d.label}
                </Link>
              ))}
            </div>
          ) : null}
          <span className="rw g8 wr">
            <Chips chips={stages} size="" />
          </span>
        </div>
        {groups.length ? (
          <div className={groups.length > 1 ? "gr c3" : "gr c2"} style={{ alignItems: "start" }}>
            {groups.map((g) => (
              <div key={g.stage} className="card" style={{ padding: "16px 18px 8px" }}>
                <span className="b f16">{g.stage}</span>
                {g.rows.map((s, i) => (
                  <ShowRow key={s.id} s={s} first={i === 0} />
                ))}
              </div>
            ))}
          </div>
        ) : (
          <Empty title="No shows on this day" text="Pick another day or check back when the line-up is published." />
        )}
      </div>
    </DShell>
  );
}
