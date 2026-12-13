import Link from "next/link";
import { media } from "@/lib/media";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqPrizeD.dc.html (desktop, 1440)
export default function SqPrizeD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px" }}>
      <div className="dsh" style={{ minHeight: "900px" }}>
        <FanSidebar active="Rewards" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <Link className="ib" href="/rewards" aria-label="Back">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </Link>
            <div className="col f1">
              <h1 className="dsp f32">
                Prize
              </h1>
            </div>
            <span className="dsearch">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16 16l4.5 4.5" />
              </svg>
              Search quests, places, friends
            </span>
            <Link className="cp lg sur" href="/streak">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
              </svg>
              6
            </Link>
            <Link className="cp lg sur mono" href="/shop">
              <span className="lime">
                640
              </span>
              {" pts"}
            </Link>
            <Link className="ib line" href="/inbox" aria-label="Inbox">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
              </svg>
            </Link>
          </header>
          <div className="dcont">
            <div style={{ display: "grid", gridTemplateColumns: "400px minmax(0,1fr)", gap: "40px", alignItems: "center" }}>
              <div className="tk">
                <div className="ph" style={{ height: "190px", borderRadius: "0" }}>
                  <img src={media("956a62b6bd3f14b4d1e88fe73083564d.jpg")} alt="A cold lemonade at a festival stand" style={{ objectPosition: "center" }} />
                  <span className="cp coral dsp f16" style={{ position: "absolute", left: "14px", top: "14px" }}>
                    brisa
                  </span>
                </div>
                <div style={{ padding: "18px 22px 6px" }}>
                  <h1 className="dsp f32">
                    One collectible can, on us
                  </h1>
                </div>
                <div className="rel" style={{ margin: "12px 0" }}>
                  <span className="notch" style={{ left: "-13px" }} />
                  <span className="notch" style={{ right: "-13px" }} />
                  <div className="dotl" style={{ margin: "0 22px" }} />
                </div>
                <div className="col ac g10" style={{ padding: "6px 22px 22px" }}>
                  <svg aria-hidden="true" width="200" height="200" viewBox="0 0 200 200">
                    <rect x="72.00" y="0.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="0.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="96.00" y="0.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="0.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="0.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="8.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="8.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="16.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="16.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="16.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="16.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="16.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="120.00" y="16.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="16.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="24.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="24.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="32.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="32.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="32.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="32.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="32.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="40.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="40.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="40.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="48.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="48.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="48.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="120.00" y="48.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="48.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="56.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="56.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="56.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="56.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="0.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="8.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="56.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="96.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="120.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="136.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="152.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="160.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="176.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="184.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="192.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="8.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="24.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="96.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="120.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="136.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="144.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="152.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="160.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="0.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="16.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="24.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="56.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="160.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="0.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="16.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="48.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="56.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="96.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="136.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="144.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="184.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="192.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="8.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="40.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="56.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="136.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="144.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="152.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="168.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="40.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="120.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="152.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="176.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="192.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="16.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="32.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="48.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="96.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="136.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="144.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="160.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="176.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="184.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="192.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="0.00" y="120.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="8.00" y="120.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="120.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="120.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="120.00" y="120.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="136.00" y="120.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="160.00" y="120.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="184.00" y="120.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="192.00" y="120.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="0.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="40.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="48.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="56.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="96.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="120.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="136.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="144.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="152.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="176.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="184.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="136.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="96.00" y="136.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="136.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="136.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="136.00" y="136.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="192.00" y="136.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="144.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="144.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="144.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="144.00" y="144.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="152.00" y="144.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="176.00" y="144.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="184.00" y="144.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="152.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="152.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="152.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="152.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="96.00" y="152.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="152.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="120.00" y="152.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="152.00" y="152.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="160.00" y="152.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="176.00" y="152.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="192.00" y="152.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="160.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="160.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="120.00" y="160.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="144.00" y="160.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="168.00" y="160.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="176.00" y="160.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="192.00" y="160.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="168.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="168.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="168.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="168.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="136.00" y="168.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="144.00" y="168.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="160.00" y="168.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="168.00" y="168.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="176.00" y="168.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="184.00" y="168.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="176.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="176.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="96.00" y="176.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="176.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="120.00" y="176.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="168.00" y="176.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="184.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="184.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="184.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="184.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="184.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="184.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="176.00" y="184.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="192.00" y="184.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="192.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="192.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="120.00" y="192.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="160.00" y="192.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="176.00" y="192.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="192.00" y="192.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="0.0" y="0.0" width="56.0" height="56.0" fill="#100c24" />
                    <rect x="8.0" y="8.0" width="40.0" height="40.0" fill="#f7f3ea" />
                    <rect x="16.0" y="16.0" width="24.0" height="24.0" fill="#100c24" />
                    <rect x="144.0" y="0.0" width="56.0" height="56.0" fill="#100c24" />
                    <rect x="152.0" y="8.0" width="40.0" height="40.0" fill="#f7f3ea" />
                    <rect x="160.0" y="16.0" width="24.0" height="24.0" fill="#100c24" />
                    <rect x="0.0" y="144.0" width="56.0" height="56.0" fill="#100c24" />
                    <rect x="8.0" y="152.0" width="40.0" height="40.0" fill="#f7f3ea" />
                    <rect x="16.0" y="160.0" width="24.0" height="24.0" fill="#100c24" />
                  </svg>
                  <span className="mono f24">
                    BRS-7F2K
                  </span>
                  <span className="f13 sb tc" style={{ opacity: ".7" }}>
                    Show the code at the Brisa stand. Held for you until 22:40.
                  </span>
                </div>
              </div>
              <div className="col g16">
                <div className="col g8">
                  <span className="cp busy">
                    Held for 28 min
                  </span>
                  <h2 className="dsp f40">
                    Pick it up at the Brisa stand
                  </h2>
                  <p className="mut f16">
                    Next to the Small Stage, 4 minutes from you.
                  </p>
                </div>
                <div className="card">
                  <div className="lr">
                    <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#d4ff3a" }}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 20h2" />
                      </svg>
                    </span>
                    <span className="col f1">
                      <span className="b">
                        A crew member scans the code
                      </span>
                      <span className="mut f13">
                        It works once
                      </span>
                    </span>
                  </div>
                  <div className="lr">
                    <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#ffc83a" }}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                    </span>
                    <span className="col f1">
                      <span className="b">
                        Your can is held until 22:40
                      </span>
                      <span className="mut f13">
                        After that it goes back to the drop
                      </span>
                    </span>
                  </div>
                  <div className="lr">
                    <span className="it" style={{ width: "40px", height: "40px", borderRadius: "13px", background: "#262050", color: "#4cd3ff" }}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 7h16v12H3zM3 7l12-3v3M15 13h3" />
                      </svg>
                    </span>
                    <span className="col f1">
                      <span className="b">
                        Works offline
                      </span>
                      <span className="mut f13">
                        Add it to your phone wallet, it opens without signal
                      </span>
                    </span>
                  </div>
                </div>
                <div className="rw g12">
                  <button type="button" className="bt sec">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 7h16v12H3zM3 7l12-3v3M15 13h3" />
                    </svg>
                    Add to wallet
                  </button>
                  <button type="button" className="bt sec">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 3L3 10l7 3 3 7zM10 13l5-5" />
                    </svg>
                    Send to my phone
                  </button>
                  <Link className="bt grow" href="/rewards">
                    Done
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
