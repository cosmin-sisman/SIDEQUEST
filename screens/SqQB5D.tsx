import Link from "next/link";
import { media } from "@/lib/media";

// Design: design-ref/SqQB5D.dc.html (desktop, 1440)
export default function SqQB5D() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "1050px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="ftop">
        <span className="rw g12">
          <Link className="ib sm line" href="/console/quests" aria-label="Close">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </Link>
          <img className="th" src={media("235719d3ae24b5b504b9c522c182c54a.jpg")} alt="" style={{ width: "36px", height: "36px", borderRadius: "10px", objectPosition: "center" }} />
          <span className="col">
            <span className="b f14">
              The light behind the stage
            </span>
            <span className="mut f12 rw g6">
              Chain, by Lumen
              <span className="cp sm">
                Draft
              </span>
            </span>
          </span>
        </span>
        <span className="rw g24">
          <Link className="rw g8 f14 sb " href="/console/quests/new">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
              <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            Basics
          </Link>
          <Link className="rw g8 f14 sb " href="/console/quests/new/steps">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
              <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            Steps and proofs
          </Link>
          <Link className="rw g8 f14 sb " href="/console/quests/new/rewards">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
              <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            Rewards
          </Link>
          <Link className="rw g8 f14 sb " href="/console/quests/new/rules">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
              <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#100c24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            Rules
          </Link>
          <Link className="rw g8 f14 sb " href="/console/quests/new/review">
            <span className="it mono f12" style={{ width: "24px", height: "24px", borderRadius: "99px", background: "#f7f3ea", color: "#100c24" }}>
              5
            </span>
            Review
          </Link>
        </span>
        <span className="rw g12">
          <span className="mut f13 sb rw g6">
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3ddc84" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            Saved
          </span>
          <Link className="bt md" href="/console/quests">
            Schedule the quest
          </Link>
        </span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "288px minmax(0,1fr) 300px", gap: "32px", alignItems: "start", padding: "32px 36px 56px" }}>
        <div className="col g16">
          <div className="card col g2" style={{ padding: "8px" }}>
            <Link className="rw g12" href="/console/quests/new" style={{ padding: "11px 12px", borderRadius: "14px" }}>
              <span className="it" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#d4ff3a", color: "#100c24" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">
                  Form
                </span>
                <span className="mut f12">
                  Chain, 5 steps in order
                </span>
              </span>
            </Link>
            <Link className="rw g12" href="/console/quests/new/steps" style={{ padding: "11px 12px", borderRadius: "14px" }}>
              <span className="it" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#d4ff3a", color: "#100c24" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="6" cy="18" r="2.500" />
                  <circle cx="18" cy="6" r="2.500" />
                  <path d="M8.500 18H14a3.500 3.500 0 0 0 0-7h-4a3.500 3.500 0 0 1 0-7h5.500" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">
                  Steps
                </span>
                <span className="mut f12">
                  Photo clue, tap, live moment, video, post
                </span>
              </span>
            </Link>
            <Link className="rw g12" href="/console/quests/new/rewards" style={{ padding: "11px 12px", borderRadius: "14px" }}>
              <span className="it" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#d4ff3a", color: "#100c24" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-4-5-1.5S10 7 12 7zM12 7c1-3 5-4 5-1.5S14 7 12 7z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">
                  Reward
                </span>
                <span className="mut f12">
                  300 XP, 150 points, a backstage tour
                </span>
              </span>
            </Link>
            <Link className="rw g12" href="/console/quests/new/rules" style={{ padding: "11px 12px", borderRadius: "14px" }}>
              <span className="it" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#d4ff3a", color: "#100c24" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6z" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">
                  Rules
                </span>
                <span className="mut f12">
                  Ticket needed, once per fan
                </span>
              </span>
            </Link>
            <Link className="rw g12" href="/console/quests/new/review" style={{ padding: "11px 12px", borderRadius: "14px", background: "#262050" }}>
              <span className="it" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#f7f3ea", color: "#100c24" }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 21V4M5 4h12l-2 4 2 4H5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="b f14">
                  Publish
                </span>
                <span className="mut f12">
                  Not published yet
                </span>
              </span>
            </Link>
          </div>
        </div>
        <div className="col g20">
          <div className="col g6">
            <h1 className="dsp f36">
              One last look
            </h1>
            <p className="mut f16">
              Check it, test it, then let it out.
            </p>
          </div>
          <section className="card" style={{ padding: "16px" }}>
            <div className="rw jb g12" style={{ marginBottom: "14px" }}>
              <div className="col g2">
                <h2 className="b f16">
                  Ready to go live?
                </h2>
              </div>
              <span className="cp sm busy">
                1 thing to look at
              </span>
            </div>
            <div className="rw g10 f14 as" style={{ padding: "7px 0" }}>
              <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="sb">
                  Five steps, each with a proof
                </span>
              </span>
            </div>
            <div className="rw g10 f14 as" style={{ padding: "7px 0" }}>
              <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="sb">
                  The prize has stock, a hold time and a fallback
                </span>
              </span>
            </div>
            <div className="rw g10 f14 as" style={{ padding: "7px 0" }}>
              <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="sb">
                  The window sits inside the event
                </span>
              </span>
            </div>
            <div className="rw g10 f14 as" style={{ padding: "7px 0" }}>
              <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#d4ff3a", color: "#100c24" }}>
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="sb">
                  Every place has a working check-in
                </span>
                <span className="mut f12">
                  Lumen post 1 answered a test tap 4 minutes ago
                </span>
              </span>
            </div>
            <div className="rw g10 f14 as" style={{ padding: "7px 0" }}>
              <span className="it" style={{ width: "22px", height: "22px", borderRadius: "99px", background: "#ffb020", color: "#100c24" }}>
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l10 17H2zM12 10v4M12 17v.5" />
                </svg>
              </span>
              <span className="col f1">
                <span className="sb">
                  Step 5 uses Social posts, which is in sandbox
                </span>
                <span className="mut f12">
                  Only test accounts can finish it today. Swap it for a photo check, or publish anyway.
                </span>
              </span>
            </div>
          </section>
          <section className="card" style={{ padding: "16px" }}>
            <div className="rw jb g12" style={{ marginBottom: "14px" }}>
              <div className="col g2">
                <h2 className="b f16">
                  What gets saved
                </h2>
                <span className="mut f13">
                  The quest as data
                </span>
              </div>
              <button type="button" className="bt xs sec">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 8h12v12H8zM16 8V4H4v12h4" />
                </svg>
                Copy
              </button>
            </div>
            <div className="code" style={{ fontSize: "12px" }}>
              {"{\n  "}
              <span className="sky">
                {"\"id\""}
              </span>
              {": "}
              <span className="lime">
                {"\"chain_lumen_backstage\""}
              </span>
              {",\n  "}
              <span className="sky">
                {"\"cadence\""}
              </span>
              {": "}
              <span className="lime">
                {"\"chain\""}
              </span>
              {",\n  "}
              <span className="sky">
                {"\"sponsor\""}
              </span>
              {": "}
              <span className="lime">
                {"\"lumen\""}
              </span>
              {",\n  "}
              <span className="sky">
                {"\"window\""}
              </span>
              {": { "}
              <span className="sky">
                {"\"from\""}
              </span>
              {": "}
              <span className="lime">
                {"\"2027-07-09T16:00\""}
              </span>
              {", "}
              <span className="sky">
                {"\"to\""}
              </span>
              {": "}
              <span className="lime">
                {"\"2027-07-11T23:59\""}
              </span>
              {" },\n  "}
              <span className="sky">
                {"\"steps\""}
              </span>
              {": [\n    { "}
              <span className="sky">
                {"\"proof\""}
              </span>
              {": "}
              <span className="lime">
                {"\"photo_clue\""}
              </span>
              {", "}
              <span className="sky">
                {"\"place\""}
              </span>
              {": "}
              <span className="lime">
                {"\"lumen\""}
              </span>
              {" },\n    { "}
              <span className="sky">
                {"\"proof\""}
              </span>
              {": "}
              <span className="lime">
                {"\"nfc_tap\""}
              </span>
              {", "}
              <span className="sky">
                {"\"place\""}
              </span>
              {": "}
              <span className="lime">
                {"\"lumen_post_1\""}
              </span>
              {" },\n    { "}
              <span className="sky">
                {"\"proof\""}
              </span>
              {": "}
              <span className="lime">
                {"\"live_moment\""}
              </span>
              {", "}
              <span className="sky">
                {"\"at\""}
              </span>
              {": "}
              <span className="lime">
                {"\"23:00\""}
              </span>
              {", "}
              <span className="sky">
                {"\"seconds\""}
              </span>
              {": 60 },\n    { "}
              <span className="sky">
                {"\"proof\""}
              </span>
              {": "}
              <span className="lime">
                {"\"video_ai\""}
              </span>
              {", "}
              <span className="sky">
                {"\"seconds\""}
              </span>
              {": 10, "}
              <span className="sky">
                {"\"min_score\""}
              </span>
              {": 0.8 },\n    { "}
              <span className="sky">
                {"\"proof\""}
              </span>
              {": "}
              <span className="lime">
                {"\"ugc_post\""}
              </span>
              {", "}
              <span className="sky">
                {"\"tag\""}
              </span>
              {": "}
              <span className="lime">
                {"\"#LumenAurora\""}
              </span>
              {" }\n  ],\n  "}
              <span className="sky">
                {"\"rewards\""}
              </span>
              {": { "}
              <span className="sky">
                {"\"xp\""}
              </span>
              {": 300, "}
              <span className="sky">
                {"\"points\""}
              </span>
              {": 150 },\n  "}
              <span className="sky">
                {"\"final_reward\""}
              </span>
              {": { "}
              <span className="sky">
                {"\"id\""}
              </span>
              {": "}
              <span className="lime">
                {"\"backstage_tour\""}
              </span>
              {", "}
              <span className="sky">
                {"\"stock\""}
              </span>
              {": 20, "}
              <span className="sky">
                {"\"fallback\""}
              </span>
              {": { "}
              <span className="sky">
                {"\"points\""}
              </span>
              {": 150 } },\n  "}
              <span className="sky">
                {"\"requires\""}
              </span>
              : [
              <span className="lime">
                {"\"ticket_scan\""}
              </span>
              {"],\n  "}
              <span className="sky">
                {"\"counts_for\""}
              </span>
              : [
              <span className="lime">
                {"\"season_aurora_summer\""}
              </span>
              {", "}
              <span className="lime">
                {"\"streak\""}
              </span>
              {"],\n  "}
              <span className="sky">
                {"\"anti_cheat\""}
              </span>
              {": { "}
              <span className="sky">
                {"\"radius_m\""}
              </span>
              {": 80, "}
              <span className="sky">
                {"\"min_dwell_s\""}
              </span>
              {": 120, "}
              <span className="sky">
                {"\"dedupe_photo\""}
              </span>
              {": true },\n  "}
              <span className="sky">
                {"\"on_fail\""}
              </span>
              {": { "}
              <span className="sky">
                {"\"retries\""}
              </span>
              {": 3, "}
              <span className="sky">
                {"\"then\""}
              </span>
              {": "}
              <span className="lime">
                {"\"manual_review\""}
              </span>
              {" }\n}"}
            </div>
          </section>
        </div>
        <div className="col g16">
          <div className="card col g12" style={{ padding: "16px", borderColor: "#d4ff3a" }}>
            <span className="b f16">
              Publish
            </span>
            <div className="rw g10 f14" style={{ padding: "11px 12px", borderRadius: "12px", background: "#262050" }}>
              <span className="rad on">
                <i />
              </span>
              <span className="f1 sb">
                When the window opens
              </span>
              <span className="mut f12">
                Fri 9 July, 16:00
              </span>
            </div>
            <div className="rw g10 f14" style={{ padding: "11px 12px", borderRadius: "12px", boxShadow: "inset 0 0 0 1px #3a3368" }}>
              <span className="rad">
                <i />
              </span>
              <span className="f1 sb">
                Right now
              </span>
              <span className="mut f12" />
            </div>
            <div className="rw g10 f14" style={{ padding: "11px 12px", borderRadius: "12px", boxShadow: "inset 0 0 0 1px #3a3368" }}>
              <span className="rad">
                <i />
              </span>
              <span className="f1 sb">
                Keep it as a draft
              </span>
              <span className="mut f12" />
            </div>
            <Link className="bt full md" href="/console/quests">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              Schedule the quest
            </Link>
            <span className="mut f12 tc">
              Fans near Lumen get it on their Today tab when it opens.
            </span>
          </div>
          <div className="card" style={{ padding: "14px 16px" }}>
            <div className="rw g14">
              <div className="card cream" style={{ padding: "8px", borderRadius: "14px" }}>
                <svg aria-hidden="true" width="84" height="84" viewBox="0 0 84 84">
                  <rect x="36.96" y="0.00" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="43.68" y="0.00" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="50.40" y="0.00" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="53.76" y="0.00" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="26.88" y="3.36" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="30.24" y="3.36" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="33.60" y="3.36" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="36.96" y="3.36" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="40.32" y="3.36" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="47.04" y="3.36" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="26.88" y="6.72" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="30.24" y="6.72" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="50.40" y="6.72" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="26.88" y="10.08" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="36.96" y="10.08" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="40.32" y="10.08" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="43.68" y="10.08" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="53.76" y="10.08" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="30.24" y="13.44" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="33.60" y="13.44" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="36.96" y="13.44" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="43.68" y="13.44" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="47.04" y="13.44" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="50.40" y="13.44" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="53.76" y="13.44" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="26.88" y="16.80" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="36.96" y="16.80" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="40.32" y="16.80" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="43.68" y="16.80" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="47.04" y="16.80" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="26.88" y="20.16" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="30.24" y="20.16" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="43.68" y="20.16" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="30.24" y="23.52" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="36.96" y="23.52" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="40.32" y="23.52" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="43.68" y="23.52" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="16.80" y="26.88" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="23.52" y="26.88" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="26.88" y="26.88" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="30.24" y="26.88" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="33.60" y="26.88" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="36.96" y="26.88" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="47.04" y="26.88" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="50.40" y="26.88" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="57.12" y="26.88" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="67.20" y="26.88" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="70.56" y="26.88" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="77.28" y="26.88" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="80.64" y="26.88" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="13.44" y="30.24" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="26.88" y="30.24" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="30.24" y="30.24" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="33.60" y="30.24" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="50.40" y="30.24" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="57.12" y="30.24" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="67.20" y="30.24" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="73.92" y="30.24" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="0.00" y="33.60" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="6.72" y="33.60" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="10.08" y="33.60" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="16.80" y="33.60" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="20.16" y="33.60" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="26.88" y="33.60" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="33.60" y="33.60" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="40.32" y="33.60" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="43.68" y="33.60" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="47.04" y="33.60" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="50.40" y="33.60" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="73.92" y="33.60" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="80.64" y="33.60" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="20.16" y="36.96" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="23.52" y="36.96" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="26.88" y="36.96" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="30.24" y="36.96" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="36.96" y="36.96" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="40.32" y="36.96" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="43.68" y="36.96" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="50.40" y="36.96" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="57.12" y="36.96" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="60.48" y="36.96" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="63.84" y="36.96" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="67.20" y="36.96" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="70.56" y="36.96" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="80.64" y="36.96" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="0.00" y="40.32" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="3.36" y="40.32" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="10.08" y="40.32" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="16.80" y="40.32" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="23.52" y="40.32" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="33.60" y="40.32" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="40.32" y="40.32" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="43.68" y="40.32" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="47.04" y="40.32" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="53.76" y="40.32" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="60.48" y="40.32" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="67.20" y="40.32" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="70.56" y="40.32" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="80.64" y="40.32" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="6.72" y="43.68" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="10.08" y="43.68" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="16.80" y="43.68" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="23.52" y="43.68" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="47.04" y="43.68" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="50.40" y="43.68" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="53.76" y="43.68" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="60.48" y="43.68" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="63.84" y="43.68" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="67.20" y="43.68" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="80.64" y="43.68" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="0.00" y="47.04" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="13.44" y="47.04" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="26.88" y="47.04" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="30.24" y="47.04" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="40.32" y="47.04" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="43.68" y="47.04" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="57.12" y="47.04" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="60.48" y="47.04" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="63.84" y="47.04" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="67.20" y="47.04" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="70.56" y="47.04" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="80.64" y="47.04" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="0.00" y="50.40" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="3.36" y="50.40" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="10.08" y="50.40" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="13.44" y="50.40" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="33.60" y="50.40" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="50.40" y="50.40" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="53.76" y="50.40" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="60.48" y="50.40" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="63.84" y="50.40" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="67.20" y="50.40" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="70.56" y="50.40" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="73.92" y="50.40" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="6.72" y="53.76" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="10.08" y="53.76" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="16.80" y="53.76" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="30.24" y="53.76" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="33.60" y="53.76" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="36.96" y="53.76" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="40.32" y="53.76" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="47.04" y="53.76" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="63.84" y="53.76" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="67.20" y="53.76" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="73.92" y="53.76" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="77.28" y="53.76" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="33.60" y="57.12" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="40.32" y="57.12" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="53.76" y="57.12" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="67.20" y="57.12" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="77.28" y="57.12" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="26.88" y="60.48" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="30.24" y="60.48" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="50.40" y="60.48" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="67.20" y="60.48" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="77.28" y="60.48" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="26.88" y="63.84" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="30.24" y="63.84" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="33.60" y="63.84" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="40.32" y="63.84" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="47.04" y="63.84" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="70.56" y="63.84" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="77.28" y="63.84" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="33.60" y="67.20" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="40.32" y="67.20" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="43.68" y="67.20" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="57.12" y="67.20" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="67.20" y="67.20" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="70.56" y="67.20" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="26.88" y="70.56" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="57.12" y="70.56" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="77.28" y="70.56" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="26.88" y="73.92" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="30.24" y="73.92" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="43.68" y="73.92" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="47.04" y="73.92" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="50.40" y="73.92" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="57.12" y="73.92" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="60.48" y="73.92" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="67.20" y="73.92" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="70.56" y="73.92" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="30.24" y="77.28" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="43.68" y="77.28" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="47.04" y="77.28" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="53.76" y="77.28" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="60.48" y="77.28" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="67.20" y="77.28" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="70.56" y="77.28" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="73.92" y="77.28" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="26.88" y="80.64" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="33.60" y="80.64" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="40.32" y="80.64" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="50.40" y="80.64" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="63.84" y="80.64" width="3.66" height="3.66" fill="#100c24" />
                  <rect x="0.0" y="0.0" width="23.52" height="23.52" fill="#100c24" />
                  <rect x="3.36" y="3.36" width="16.8" height="16.8" fill="#f7f3ea" />
                  <rect x="6.72" y="6.72" width="10.08" height="10.08" fill="#100c24" />
                  <rect x="60.48" y="0.0" width="23.52" height="23.52" fill="#100c24" />
                  <rect x="63.839999999999996" y="3.36" width="16.8" height="16.8" fill="#f7f3ea" />
                  <rect x="67.2" y="6.72" width="10.08" height="10.08" fill="#100c24" />
                  <rect x="0.0" y="60.48" width="23.52" height="23.52" fill="#100c24" />
                  <rect x="3.36" y="63.839999999999996" width="16.8" height="16.8" fill="#f7f3ea" />
                  <rect x="6.72" y="67.2" width="10.08" height="10.08" fill="#100c24" />
                </svg>
              </div>
              <span className="col f1 g4">
                <span className="b">
                  Try it on your phone first
                </span>
                <span className="mut f13">
                  A test run does not use stock and does not show in the numbers.
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
