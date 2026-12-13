import { ConsoleSidebar } from "@/components/shell/ConsoleSidebar";

// Design: design-ref/SqCIntegrationsD.dc.html (desktop, 1440)
export default function SqCIntegrationsD() {
  return (
    <div className="sqa sqd" style={{ width: "100%", minWidth: "1280px", minHeight: "949px", background: "#100c24", color: "#f7f3ea" }}>
      <div className="csh" style={{ minHeight: "900px" }}>
        <ConsoleSidebar active="Integrations" />
        <div style={{ minWidth: "0" }}>
          <header className="ctop">
            <div className="col f1">
              <h1 className="dsp f26">
                Integrations
              </h1>
              <span className="mut f13">
                8 services: 3 connected, 2 in sandbox, 3 in demo mode
              </span>
            </div>
            <button type="button" className="bt md sec">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 5H5v14h14v-5M14 4h6v6M20 4l-9 9" />
              </svg>
              Read the API guide
            </button>
          </header>
          <div className="ccont col g20">
            <div className="gr c4" style={{ gap: "14px" }}>
              <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                <div className="rw jb">
                  <span className="it" style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#ffc83a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8a2 2 0 0 0 0 4v5h18v-5a2 2 0 0 1 0-4V5H3zM14 5v12" />
                    </svg>
                  </span>
                  <span className="cp sm busy">
                    Demo mode
                  </span>
                </div>
                <span className="b f15">
                  Ticketing
                </span>
                <span className="mut f13" style={{ minHeight: "36px" }}>
                  Checks that a ticket is real and which days it covers.
                </span>
                <div className="rw jb">
                  <span className="mut f12">
                    Used by: Ticket scan
                  </span>
                  <span className="f13 sb lime">
                    Set up
                  </span>
                </div>
              </div>
              <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                <div className="rw jb">
                  <span className="it" style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#4cd3ff", color: "#100c24" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H4zM17 14h3v6h-3z" />
                    </svg>
                  </span>
                  <span className="cp sm ok">
                    Connected
                  </span>
                </div>
                <span className="b f15">
                  Music streaming
                </span>
                <span className="mut f13" style={{ minHeight: "36px" }}>
                  {"Counts listening minutes, with the fan's consent."}
                </span>
                <div className="rw jb">
                  <span className="mut f12">
                    Used by: Listening
                  </span>
                  <span className="f13 sb lime">
                    Manage
                  </span>
                </div>
              </div>
              <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                <div className="rw jb">
                  <span className="it" style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="13" cy="4" r="2" />
                      <path d="M9 21l2-6 3 3v3M7 12l3-4 4 1 2 4M11 15l-1-5" />
                    </svg>
                  </span>
                  <span className="cp sm sky">
                    Sandbox
                  </span>
                </div>
                <span className="b f15">
                  Activity tracker
                </span>
                <span className="mut f13" style={{ minHeight: "36px" }}>
                  Reads distance for movement quests.
                </span>
                <div className="rw jb">
                  <span className="mut f12">
                    Used by: Movement
                  </span>
                  <span className="f13 sb lime">
                    Set up
                  </span>
                </div>
              </div>
              <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                <div className="rw jb">
                  <span className="it" style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#ff5b3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h18v12H3zM3 10h18M7 15h4" />
                    </svg>
                  </span>
                  <span className="cp sm busy">
                    Demo mode
                  </span>
                </div>
                <span className="b f15">
                  Partner payments
                </span>
                <span className="mut f13" style={{ minHeight: "36px" }}>
                  Confirms a purchase at a partner without a receipt code.
                </span>
                <div className="rw jb">
                  <span className="mut f12">
                    Used by: Partner payment
                  </span>
                  <span className="f13 sb lime">
                    Set up
                  </span>
                </div>
              </div>
              <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                <div className="rw jb">
                  <span className="it" style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#8c6bff", color: "#100c24" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 10v4l3 .500v-5zM7 9.500L19 5v14L7 14.500M9 15v4h3v-3" />
                    </svg>
                  </span>
                  <span className="cp sm sky">
                    Sandbox
                  </span>
                </div>
                <span className="b f15">
                  Social posts
                </span>
                <span className="mut f13" style={{ minHeight: "36px" }}>
                  Checks that a tagged post is public and still up.
                </span>
                <div className="rw jb">
                  <span className="mut f12">
                    Used by: Post check
                  </span>
                  <span className="f13 sb lime">
                    Set up
                  </span>
                </div>
              </div>
              <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                <div className="rw jb">
                  <span className="it" style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#ffc83a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
                    </svg>
                  </span>
                  <span className="cp sm ok">
                    Connected
                  </span>
                </div>
                <span className="b f15">
                  Web push
                </span>
                <span className="mut f13" style={{ minHeight: "36px" }}>
                  Sends notifications to phones and browsers.
                </span>
                <div className="rw jb">
                  <span className="mut f12">
                    Used by: Push
                  </span>
                  <span className="f13 sb lime">
                    Manage
                  </span>
                </div>
              </div>
              <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                <div className="rw jb">
                  <span className="it" style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#4cd3ff", color: "#100c24" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 7h16v12H3zM3 7l12-3v3M15 13h3" />
                    </svg>
                  </span>
                  <span className="cp sm busy">
                    Demo mode
                  </span>
                </div>
                <span className="b f15">
                  Wallet passes
                </span>
                <span className="mut f13" style={{ minHeight: "36px" }}>
                  Puts a prize ticket in the phone wallet, works offline.
                </span>
                <div className="rw jb">
                  <span className="mut f12">
                    Used by: Prizes
                  </span>
                  <span className="f13 sb lime">
                    Set up
                  </span>
                </div>
              </div>
              <div className="card col g10" style={{ padding: "16px", borderRadius: "20px" }}>
                <div className="rw jb">
                  <span className="it" style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#d4ff3a", color: "#100c24" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14" />
                    </svg>
                  </span>
                  <span className="cp sm ok">
                    Connected
                  </span>
                </div>
                <span className="b f15">
                  Maps and calendar
                </span>
                <span className="mut f13" style={{ minHeight: "36px" }}>
                  Opens directions and adds sets to a calendar.
                </span>
                <div className="rw jb">
                  <span className="mut f12">
                    Used by: Places
                  </span>
                  <span className="f13 sb lime">
                    Manage
                  </span>
                </div>
              </div>
            </div>
            <div className="gr c2" style={{ gap: "20px", alignItems: "start" }}>
              <section className="card" style={{ padding: "18px" }}>
                <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                  <div className="col g2">
                    <h2 className="b f16">
                      For developers
                    </h2>
                    <span className="mut f13">
                      Keys and webhooks
                    </span>
                  </div>
                  <button type="button" className="bt xs sec">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                    Add a webhook
                  </button>
                </div>
                <div className="col g12">
                  <div className="fld">
                    <span className="lab">
                      API key
                    </span>
                    <div className="inp md">
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a9a3c9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="8" cy="15" r="4" />
                        <path d="M11 12l9-9M16 7l3 3M14 9l2 2" />
                      </svg>
                      <span className="f1">
                        sq_live_••••••••••••4f2a
                      </span>
                      <button type="button" className="bt xs sec">
                        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M8 8h12v12H8zM16 8V4H4v12h4" />
                        </svg>
                        Copy
                      </button>
                    </div>
                  </div>
                  <div className="rw g10 f13" style={{ padding: "8px 0", borderTop: "1px solid #2a2450" }}>
                    <span className="live" />
                    <span className="mono f12 f1 el">
                      northlight.example/hooks/sidequest
                    </span>
                    <span className="mut">
                      3 events
                    </span>
                    <span className="cp sm ok">
                      200, 2 s ago
                    </span>
                  </div>
                </div>
              </section>
              <section className="card" style={{ padding: "18px" }}>
                <div className="rw jb g12" style={{ marginBottom: "14px" }}>
                  <div className="col g2">
                    <h2 className="b f16">
                      What a webhook sends
                    </h2>
                  </div>
                  <span className="cp sm">
                    quest.completed
                  </span>
                </div>
                <div className="code">
                  {"{\n  "}
                  <span className="sky">
                    {"\"event\""}
                  </span>
                  {": "}
                  <span className="lime">
                    {"\"quest.completed\""}
                  </span>
                  {",\n  "}
                  <span className="sky">
                    {"\"quest_id\""}
                  </span>
                  {": "}
                  <span className="lime">
                    {"\"chain_lumen_backstage\""}
                  </span>
                  {",\n  "}
                  <span className="sky">
                    {"\"fan\""}
                  </span>
                  {": "}
                  <span className="lime">
                    {"\"f_9k2m\""}
                  </span>
                  {",\n  "}
                  <span className="sky">
                    {"\"xp\""}
                  </span>
                  {": 300, "}
                  <span className="sky">
                    {"\"points\""}
                  </span>
                  {": 150,\n  "}
                  <span className="sky">
                    {"\"reward\""}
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
                    {"\"stock_left\""}
                  </span>
                  {": 13 },\n  "}
                  <span className="sky">
                    {"\"at\""}
                  </span>
                  {": "}
                  <span className="lime">
                    {"\"2027-07-10T22:19:04+03:00\""}
                  </span>
                  {"\n}"}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
