import Link from "next/link";
import { FanSidebar } from "@/components/shell/FanSidebar";
import { LEVELS, fmt } from "@/lib/levels";
import { AlmostCard, DTop, Ico, P, PointsCard, Seg, TicketCard, TicketsEmpty, walletTabs } from "@/features/rewards/parts";
import { dayLabel, type WalletData } from "@/features/rewards/queries";

// Design: design-ref/SqWalletD.dc.html (desktop, 1440)
export default function SqWalletD(d: WalletData) {
  const n = d.held.length;
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "100vh" }}>
      <div className="dsh" style={{ minHeight: "100vh" }}>
        <FanSidebar active="Rewards" />
        <div style={{ minWidth: "0" }}>
          <DTop head={d} title="Rewards" sub="Prizes you won and points you can spend" />
          <div className="dcont">
            <div className="dcols">
              <div className="col g24" style={{ minWidth: "0" }}>
                <div className="rw jb">
                  <Seg items={walletTabs(d)} />
                  <span className="mut f14">{n === 0 ? "No prizes waiting" : `${n} ${n === 1 ? "prize" : "prizes"} ready to use`}</span>
                </div>
                {d.list.length ? (
                  <div className="gr c3" style={{ gap: "16px" }}>
                    {d.list.map((t) => (
                      <TicketCard key={t.id} t={t} h={180} />
                    ))}
                  </div>
                ) : (
                  <TicketsEmpty tab={d.tab} />
                )}
                {d.almost.length ? (
                  <div className="col g12">
                    <div className="rw jb" style={{ alignItems: "flex-end" }}>
                      <div className="col g2">
                        <h2 className="dsp f22">Almost yours</h2>
                        <span className="mut f13">Prizes waiting at the end of quests you can still finish.</span>
                      </div>
                    </div>
                    <div className="gr c2">
                      {d.almost.map((a) => (
                        <AlmostCard key={a.key} a={a} />
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
              <div className="col g16" style={{ minWidth: "0" }}>
                <PointsCard points={d.points} big />
                <Link className="card vio col g12" href="/levels" style={{ padding: "18px", position: "relative", overflow: "hidden" }}>
                  <span className="it" style={{ position: "absolute", right: "16px", top: "16px", width: "52px", height: "52px", borderRadius: "99px", background: "#100c24" }}>
                    <Ico d={P.star} size={26} stroke="#d4ff3a" />
                  </span>
                  <span className="f13 sb">Your level</span>
                  <span className="dsp f40">{d.level.name}</span>
                  <div className="rw g4">
                    {LEVELS.map((l) => (
                      <span
                        key={l.name}
                        className="f1 tc f12 sb"
                        style={{ padding: "7px 0", borderRadius: "8px", background: l.name === d.level.name ? "#100c24" : "rgba(16,12,36,.14)", color: l.name === d.level.name ? "#f7f3ea" : "#100c24" }}
                      >
                        {l.name}
                      </span>
                    ))}
                  </div>
                  <div className="rw jb f13 sb">
                    <span>{d.level.next ? `To ${d.level.next}` : "Top level"}</span>
                    <span className="mono">{d.level.next ? `${fmt(d.level.toNext)} XP` : `${fmt(d.xp)} XP`}</span>
                  </div>
                </Link>
                <div className="card" style={{ padding: "16px 18px" }}>
                  <div className="rw jb">
                    <span className="b f16">Lately</span>
                    <Link className="sb f14 lime rw g4" href="/history">
                      History
                      <Ico d="M9 5l7 7-7 7" size={14} />
                    </Link>
                  </div>
                  {d.lately.length ? (
                    d.lately.map((r) => (
                      <div key={r.key} className="rw jb f14" style={{ paddingTop: "12px" }}>
                        <span className="col">
                          <span className="sb">{r.title}</span>
                          <span className="mut f12">{dayLabel(r.at)}</span>
                        </span>
                        <span className={"mono " + (r.points < 0 ? "coral" : "lime")}>
                          {r.points ? `${r.points > 0 ? "+" : ""}${fmt(r.points)}` : `+${fmt(r.xp)} XP`}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="mut f13" style={{ paddingTop: "12px" }}>
                      Nothing yet. Your first quest shows up here.
                    </div>
                  )}
                  <div className="rw g8" style={{ paddingTop: "14px" }}>
                    <Link className="cp sur" href="/badges">
                      Badges
                    </Link>
                    <Link className="cp sur" href="/levels">
                      Levels and perks
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
