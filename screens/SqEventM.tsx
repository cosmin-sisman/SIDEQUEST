import Link from "next/link";
import { media } from "@/lib/media";
import { FanTabBar } from "@/components/shell/FanTabBar";

// Design: design-ref/SqEventM.dc.html (phone, 390)
export default function SqEventM() {
  return (
    <div className="sqa sqm" style={{ width: "390px", minHeight: "1109px", overflow: "hidden", background: "#100c24", color: "#f7f3ea", paddingBottom: "112px" }}>
      <div className="ph" style={{ height: "250px", borderRadius: "0" }}>
        <img src={media("efc9028b23b228ad7b7f5589abdc6095.jpg")} alt="A festival on the lake shore in the evening" style={{ objectPosition: "center 70%" }} />
        <div className="scr fade" />
        <div className="rw jb" style={{ position: "absolute", left: "24px", right: "24px", top: "20px" }}>
          <span className="cp glass">
            Chapter 2, day 2 of 3
          </span>
          <span className="cp glass mono">
            <span className="lime">
              640
            </span>
            {" pts"}
          </span>
        </div>
        <h1 className="dsp f56" style={{ position: "absolute", left: "24px", bottom: "8px" }}>
          Aurora
        </h1>
      </div>
      <div className="px col g12" style={{ paddingTop: "6px" }}>
        <Link className="ph" href="/proof/audio" style={{ height: "178px" }}>
          <img src={media("6bb9691d570bf979febfff993d731286.jpg")} alt="A small festival stage at sunset" />
          <div className="scr" />
          <span className="cp lime" style={{ position: "absolute", left: "14px", top: "14px" }}>
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" />
            </svg>
            Picked for you, now
          </span>
          <span className="cp glass mono" style={{ position: "absolute", right: "14px", top: "14px" }}>
            +80 XP
          </span>
          <div className="col g8" style={{ position: "absolute", left: "16px", right: "16px", bottom: "14px" }}>
            <h2 className="dsp f24">
              Catch Luna Vale at the Small Stage
            </h2>
            <div className="rw g8">
              <span className="cp glass" style={{ color: "#3ddc84" }}>
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4" />
                </svg>
                Space in the crowd
              </span>
              <span className="cp glass">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="13" cy="4" r="2" />
                  <path d="M9 21l2-6 3 3v3M7 12l3-4 4 1 2 4M11 15l-1-5" />
                </svg>
                4 min
              </span>
              <span className="cp glass">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                </svg>
                2x XP
              </span>
            </div>
          </div>
        </Link>
        <div className="gr c4" style={{ gap: "8px" }}>
          <Link className="card col ac g8" href="/schedule" style={{ padding: "14px 6px", borderRadius: "18px" }}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4cd3ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
            </svg>
            <span className="f13 sb">
              Schedule
            </span>
          </Link>
          <Link className="card col ac g8" href="/map" style={{ padding: "14px 6px", borderRadius: "18px" }}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14" />
            </svg>
            <span className="f13 sb">
              Map
            </span>
          </Link>
          <Link className="card col ac g8" href="/rewards" style={{ padding: "14px 6px", borderRadius: "18px" }}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffc83a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 7h16v12H3zM3 7l12-3v3M15 13h3" />
            </svg>
            <span className="f13 sb">
              Wallet
            </span>
          </Link>
          <Link className="card col ac g8" href="/friends" style={{ padding: "14px 6px", borderRadius: "18px" }}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff5b3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="8" r="3.5" />
              <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.700 1.900 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 14.800c1.900.700 3.100 2.500 3.500 5.200" />
            </svg>
            <span className="f13 sb">
              Friends
            </span>
          </Link>
        </div>
        <Link className="card vio rw g12" href="/proof/live" style={{ padding: "14px 16px" }}>
          <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#100c24", color: "#d4ff3a" }}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
            </svg>
          </span>
          <span className="col f1">
            <span className="b f16">
              Live moment at 23:00
            </span>
            <span className="f13 sb">
              Lumen goes dark for 60 seconds. Be there.
            </span>
          </span>
          <span className="mono f16">
            01:16:22
          </span>
        </Link>
        <div className="rw jb" style={{ alignItems: "flex-end" }}>
          <div className="col g2">
            <h2 className="dsp f22">
              Quests here
            </h2>
          </div>
        </div>
        <Link className="card rw g12" href="/quests/chain" style={{ padding: "10px", borderRadius: "20px" }}>
          <img className="th" src={media("956a62b6bd3f14b4d1e88fe73083564d.jpg")} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1 g6">
            <span className="rw jb g8">
              <span className="b el">
                {"Brisa's secret recipe"}
              </span>
              <span className="mono lime f14">
                1/4
              </span>
            </span>
            <div className="rw" style={{ gap: "5px" }}>
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
            </div>
            <span className="mut f13 el">
              212 of 300 cans left
            </span>
            <span className="mut f12 rw g4">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffc83a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
              </svg>
              A collectible Brisa can
            </span>
          </span>
        </Link>
        <Link className="card rw g12" href="/quests/chain" style={{ padding: "10px", borderRadius: "20px" }}>
          <img className="th" src={media("235719d3ae24b5b504b9c522c182c54a.jpg")} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1 g6">
            <span className="rw jb g8">
              <span className="b el">
                The light behind the stage
              </span>
              <span className="mono lime f14">
                2/5
              </span>
            </span>
            <div className="rw" style={{ gap: "5px" }}>
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
            </div>
            <span className="mut f13 el">
              Live moment tonight at 23:00
            </span>
            <span className="mut f12 rw g4">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffc83a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
              </svg>
              Backstage tour, 20 spots
            </span>
          </span>
        </Link>
        <Link className="card rw g12" href="/quests/collection" style={{ padding: "10px", borderRadius: "20px" }}>
          <img className="th" src={media("6bb9691d570bf979febfff993d731286.jpg")} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1 g6">
            <span className="rw jb g8">
              <span className="b el">
                Aurora stages
              </span>
              <span className="mono lime f14">
                2/6
              </span>
            </span>
            <div className="rw" style={{ gap: "5px" }}>
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#d4ff3a" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
              <i className="f1" style={{ height: "6px", borderRadius: "99px", background: "#262050" }} />
            </div>
            <span className="mut f13 el">
              Tap the post at each stage
            </span>
          </span>
        </Link>
      </div>
      <FanTabBar active="Today" />
    </div>
  );
}
