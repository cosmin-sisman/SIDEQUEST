import Link from "next/link";
import { media } from "@/lib/media";
import { ConsoleTabBar } from "@/components/shell/ConsoleTabBar";

// Design: design-ref/SqCPartnersM.dc.html (phone, 390)
export default function SqCPartnersM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "1893px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="cmtop">
        <img className="th" src={media("efc9028b23b228ad7b7f5589abdc6095.jpg")} alt="" style={{ width: "36px", height: "36px", borderRadius: "11px", objectPosition: "center 80%" }} />
        <div className="col f1">
          <span className="dsp f20 el">
            Partners
          </span>
          <span className="mut f12 el">
            5 partners, 1 quest waiting for you
          </span>
        </div>
        <button type="button" className="ib sm line" aria-label="Alerts">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
          </svg>
        </button>
      </div>
      <div className="col g16" style={{ padding: "16px" }}>
        <div className="card col g14" style={{ padding: "18px", borderColor: "#d4ff3a" }}>
          <div className="rw jb">
            <span className="rw g10">
              <span className="it dsp" style={{ width: "32px", height: "32px", borderRadius: "9px", background: "#ff5b3a", color: "#100c24", fontSize: "16px" }}>
                b
              </span>
              <span className="col">
                <span className="b f14">
                  Brisa sent a quest
                </span>
                <span className="mut f12">
                  Dana Marin, 21:58
                </span>
              </span>
            </span>
            <span className="cp sm busy">
              In review
            </span>
          </div>
          <div className="ph" style={{ height: "140px", borderRadius: "16px" }}>
            <img src={media("5c18b59d7037565d226a890512a7f3ce.jpg")} alt="Friends dancing in the crowd" style={{ objectPosition: "center" }} />
            <div className="scr" />
            <span style={{ position: "absolute", left: "12px", top: "12px" }}>
              <span className="cp glass">
                <i style={{ width: "8px", height: "8px", borderRadius: "9px", background: "#d4ff3a", display: "block" }} />
                Daily
              </span>
            </span>
            <span className="cp lime mono" style={{ position: "absolute", right: "12px", top: "12px" }}>
              +40 XP
            </span>
            <h3 className="dsp f22" style={{ position: "absolute", left: "14px", right: "14px", bottom: "12px" }}>
              Late show at the Lake Stage
            </h3>
          </div>
          <div className="col g6 f13">
            <div className="kv">
              <span className="mut">
                Proof
              </span>
              <span className="sb">
                Live moment, 00:15, 90 seconds
              </span>
            </div>
            <div className="kv">
              <span className="mut">
                Where
              </span>
              <span className="sb">
                Lake Stage, within 60 m
              </span>
            </div>
            <div className="kv">
              <span className="mut">
                Prize
              </span>
              <span className="sb">
                A Brisa can for the first 50
              </span>
            </div>
            <div className="kv">
              <span className="mut">
                When stock is out
              </span>
              <span className="sb">
                25 points
              </span>
            </div>
          </div>
          <div className="col g8">
            <div className="rw g10 f14 as">
              <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <span className="f1">
                Fits your house rules for partner quests
              </span>
            </div>
            <div className="rw g10 f14 as">
              <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <span className="f1">
                Prize stock confirmed by Brisa, 50 cans
              </span>
            </div>
            <div className="rw g10 f14 as">
              <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#ffb020", color: "#100c24" }}>
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l10 17H2zM12 10v4M12 17v.5" />
                </svg>
              </span>
              <span className="f1">
                Starts 15 minutes before the closing fireworks
              </span>
            </div>
          </div>
          <div className="fld">
            <div className="inp md">
              <span className="f1 dim">
                Add a note for Brisa
              </span>
            </div>
          </div>
          <div className="rw g10">
            <button type="button" className="bt sm grow">
              Approve and schedule
            </button>
            <button type="button" className="bt sm sec">
              Ask for changes
            </button>
          </div>
          <Link className="f13 sb lime rw g4" href="/brand/new">
            See it as Brisa built it
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        <div className="col g10">
          <div className="mcard">
            <div className="b">
              <span className="rw g10">
                <span className="it dsp" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#ff5b3a", color: "#100c24", fontSize: "18px" }}>
                  b
                </span>
                <span className="col">
                  <span className="b">
                    Brisa
                  </span>
                  <span className="mut f12">
                    Drinks
                  </span>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">
                Quests
              </span>
              <span className="sb">
                1 live, 1 in review
              </span>
            </div>
            <div className="kv">
              <span className="mut">
                Fans reached
              </span>
              <span className="sb">
                6,420
              </span>
            </div>
            <div className="kv">
              <span className="mut">
                Status
              </span>
              <span className="sb">
                <span className="cp sm ok">
                  Active
                </span>
              </span>
            </div>
          </div>
          <div className="mcard">
            <div className="b">
              <span className="rw g10">
                <span className="it dsp" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#4cd3ff", color: "#100c24", fontSize: "18px" }}>
                  n
                </span>
                <span className="col">
                  <span className="b">
                    Nord
                  </span>
                  <span className="mut f12">
                    Apparel
                  </span>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">
                Quests
              </span>
              <span className="sb">
                1 live
              </span>
            </div>
            <div className="kv">
              <span className="mut">
                Fans reached
              </span>
              <span className="sb">
                2,180
              </span>
            </div>
            <div className="kv">
              <span className="mut">
                Status
              </span>
              <span className="sb">
                <span className="cp sm ok">
                  Active
                </span>
              </span>
            </div>
          </div>
          <div className="mcard">
            <div className="b">
              <span className="rw g10">
                <span className="it dsp" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#8c6bff", color: "#100c24", fontSize: "18px" }}>
                  l
                </span>
                <span className="col">
                  <span className="b">
                    Lumen
                  </span>
                  <span className="mut f12">
                    Light installation
                  </span>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">
                Quests
              </span>
              <span className="sb">
                1 live
              </span>
            </div>
            <div className="kv">
              <span className="mut">
                Fans reached
              </span>
              <span className="sb">
                3,120
              </span>
            </div>
            <div className="kv">
              <span className="mut">
                Status
              </span>
              <span className="sb">
                <span className="cp sm ok">
                  Active
                </span>
              </span>
            </div>
          </div>
          <div className="mcard">
            <div className="b">
              <span className="rw g10">
                <span className="it dsp" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#ffc83a", color: "#100c24", fontSize: "18px" }}>
                  m
                </span>
                <span className="col">
                  <span className="b">
                    Măr Café
                  </span>
                  <span className="mut f12">
                    Café, Cotroceni
                  </span>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">
                Quests
              </span>
              <span className="sb">
                1 live, 1 scheduled
              </span>
            </div>
            <div className="kv">
              <span className="mut">
                Fans reached
              </span>
              <span className="sb">
                1,940
              </span>
            </div>
            <div className="kv">
              <span className="mut">
                Status
              </span>
              <span className="sb">
                <span className="cp sm ok">
                  Active
                </span>
              </span>
            </div>
          </div>
          <div className="mcard">
            <div className="b">
              <span className="rw g10">
                <span className="it dsp" style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#c9cbe0", color: "#100c24", fontSize: "18px" }}>
                  p
                </span>
                <span className="col">
                  <span className="b">
                    Polar Market
                  </span>
                  <span className="mut f12">
                    Winter market
                  </span>
                </span>
              </span>
            </div>
            <div className="kv">
              <span className="mut">
                Quests
              </span>
              <span className="sb">
                1 draft
              </span>
            </div>
            <div className="kv">
              <span className="mut">
                Fans reached
              </span>
              <span className="sb">
                0
              </span>
            </div>
            <div className="kv">
              <span className="mut">
                Status
              </span>
              <span className="sb">
                <span className="cp sm sky">
                  Invited
                </span>
              </span>
            </div>
          </div>
        </div>
        <section className="card" style={{ padding: "18px" }}>
          <div className="rw jb g12" style={{ marginBottom: "14px" }}>
            <div className="col g2">
              <h2 className="b f16">
                House rules for partners
              </h2>
            </div>
          </div>
          <div className="rw jb f14" style={{ padding: "8px 0" }}>
            Every partner quest needs approval
            <span className="tg on" role="switch" aria-checked="true">
              <i />
            </span>
          </div>
          <div className="rw jb f14" style={{ padding: "8px 0" }}>
            Partners see totals, never a fan
            <span className="tg on" role="switch" aria-checked="true">
              <i />
            </span>
          </div>
          <div className="rw jb f14" style={{ padding: "8px 0" }}>
            A prize must have a fallback
            <span className="tg on" role="switch" aria-checked="true">
              <i />
            </span>
          </div>
          <div className="rw jb f14" style={{ padding: "8px 0" }}>
            Partners can send pushes
            <span className="tg" role="switch" aria-checked="false">
              <i />
            </span>
          </div>
        </section>
      </div>
      <ConsoleTabBar active="Review" />
    </div>
  );
}
