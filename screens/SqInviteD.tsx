import Link from "next/link";
import { FanSidebar } from "@/components/shell/FanSidebar";

// Design: design-ref/SqInviteD.dc.html (desktop, 1440)
export default function SqInviteD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "900px" }}>
      <div className="dsh" style={{ minHeight: "900px" }}>
        <FanSidebar active="Friends" />
        <div style={{ minWidth: "0" }}>
          <header className="dtop">
            <Link className="ib" href="/friends" aria-label="Back">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </Link>
            <div className="col f1">
              <h1 className="dsp f32">
                Invite friends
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
            <div style={{ display: "grid", gridTemplateColumns: "360px minmax(0,1fr)", gap: "36px", alignItems: "start" }}>
              <div className="col g14">
                <div className="card cream col ac g10" style={{ padding: "20px", borderRadius: "26px" }}>
                  <svg aria-hidden="true" width="200" height="200" viewBox="0 0 200 200">
                    <rect x="64.00" y="0.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="0.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="0.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="8.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="8.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="8.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="96.00" y="8.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="8.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="120.00" y="8.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="8.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="16.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="16.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="16.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="24.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="24.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="24.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="32.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="32.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="32.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="32.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="32.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="32.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="32.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="40.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="40.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="96.00" y="40.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="40.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="40.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="120.00" y="40.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="48.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="48.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="48.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="48.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="56.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="96.00" y="56.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="56.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="56.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="0.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="8.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="16.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="24.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="40.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="96.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="136.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="160.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="176.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="192.00" y="64.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="16.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="32.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="40.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="48.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="56.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="144.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="152.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="168.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="176.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="192.00" y="72.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="8.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="16.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="24.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="32.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="40.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="48.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="56.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="96.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="120.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="144.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="160.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="176.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="184.00" y="80.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="0.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="16.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="24.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="56.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="136.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="144.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="152.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="184.00" y="88.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="16.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="24.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="40.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="120.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="144.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="152.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="168.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="184.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="192.00" y="96.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="0.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="8.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="16.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="24.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="40.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="48.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="56.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="96.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="144.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="152.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="160.00" y="104.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="0.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="8.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="16.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="96.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="144.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="152.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="184.00" y="112.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="8.00" y="120.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="32.00" y="120.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="40.00" y="120.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="48.00" y="120.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="56.00" y="120.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="120.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="96.00" y="120.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="120.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="120.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="144.00" y="120.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="184.00" y="120.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="0.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="8.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="16.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="40.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="144.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="152.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="168.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="184.00" y="128.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="136.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="136.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="120.00" y="136.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="136.00" y="136.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="152.00" y="136.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="168.00" y="136.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="144.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="144.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="144.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="120.00" y="144.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="144.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="144.00" y="144.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="152.00" y="144.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="160.00" y="144.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="168.00" y="144.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="176.00" y="144.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="184.00" y="144.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="192.00" y="144.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="152.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="120.00" y="152.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="136.00" y="152.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="176.00" y="152.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="184.00" y="152.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="192.00" y="152.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="160.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="80.00" y="160.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="96.00" y="160.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="160.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="160.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="160.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="144.00" y="160.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="176.00" y="160.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="168.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="168.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="168.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="96.00" y="168.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="168.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="168.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="120.00" y="168.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="152.00" y="168.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="192.00" y="168.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="176.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="176.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="152.00" y="176.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="64.00" y="184.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="184.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="96.00" y="184.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="104.00" y="184.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="184.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="144.00" y="184.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="168.00" y="184.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="176.00" y="184.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="184.00" y="184.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="72.00" y="192.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="88.00" y="192.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="112.00" y="192.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="128.00" y="192.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="160.00" y="192.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="168.00" y="192.00" width="8.30" height="8.30" fill="#100c24" />
                    <rect x="176.00" y="192.00" width="8.30" height="8.30" fill="#100c24" />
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
                  <span className="mono f17">
                    sidequest.example/i/ana-7f2k
                  </span>
                </div>
                <div className="rw g10">
                  <button type="button" className="bt grow">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8 8h12v12H8zM16 8V4H4v12h4" />
                    </svg>
                    Copy the link
                  </button>
                  <button type="button" className="ib lg" aria-label="Share">
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6" />
                    </svg>
                  </button>
                  <button type="button" className="ib lg" aria-label="Message">
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 5h16v11H9l-5 4z" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="col g16">
                <div className="col g8">
                  <h1 className="dsp f44">
                    Quests are better with someone
                  </h1>
                  <p className="mut f16">
                    Send your link or let them scan the code.
                  </p>
                </div>
                <div className="card" style={{ padding: "14px 16px" }}>
                  <div className="rw g12">
                    <span className="it" style={{ width: "44px", height: "44px", borderRadius: "99px", background: "#ffc83a", color: "#100c24" }}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                      </svg>
                    </span>
                    <span className="col f1">
                      <span className="b">
                        100 points for you, 100 for them
                      </span>
                      <span className="mut f13">
                        Paid when your friend finishes a first quest. Up to 10 friends a season.
                      </span>
                    </span>
                  </div>
                </div>
                <span className="lab">
                  Your invites
                </span>
                <div className="card">
                  <div className="lr">
                    <span className="av" aria-hidden="true" style={{ width: "40px", height: "40px", background: "#4cd3ff", fontSize: "16px" }}>
                      I
                    </span>
                    <span className="col f1">
                      <span className="b">
                        Ioana
                      </span>
                      <span className="mut f13">
                        Joined and finished a quest
                      </span>
                    </span>
                    <span className="mono lime f14">
                      +100
                    </span>
                  </div>
                  <div className="lr">
                    <span className="av" aria-hidden="true" style={{ width: "40px", height: "40px", background: "#8c6bff", fontSize: "16px" }}>
                      D
                    </span>
                    <span className="col f1">
                      <span className="b">
                        Dan
                      </span>
                      <span className="mut f13">
                        Joined, no quest yet
                      </span>
                    </span>
                    <button type="button" className="bt xs sec">
                      Nudge
                    </button>
                  </div>
                  <div className="lr">
                    <span className="av" aria-hidden="true" style={{ width: "40px", height: "40px", background: "#f7f3ea", fontSize: "16px" }}>
                      M
                    </span>
                    <span className="col f1">
                      <span className="b">
                        Maria
                      </span>
                      <span className="mut f13">
                        Invited 2 days ago
                      </span>
                    </span>
                    <button type="button" className="bt xs sec">
                      Remind
                    </button>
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
