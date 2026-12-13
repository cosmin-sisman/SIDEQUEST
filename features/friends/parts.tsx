import Link from "next/link";
import { fmt } from "@/lib/levels";
import { media } from "@/lib/media";
import { AddFriendForm } from "@/features/friends/AddFriendForm";
import { removeFriend } from "@/features/friends/actions";
import type { FriendsData, FriendData, Top, Person } from "@/features/friends/queries";

const S = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
export const Ico = ({ d, size = 18, children }: { d?: string; size?: number; children?: React.ReactNode }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" {...S}>
    {d ? <path d={d} /> : null}
    {children}
  </svg>
);
export const BACK = "M15 5l-7 7 7 7";

/** Right side of the desktop top bar (search, streak, points, inbox) with the fan's own numbers. */
export function DTopTools({ top }: { top: Top }) {
  return (
    <>
      <Link className="dsearch" href="/search">
        <Ico>
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4.5 4.5" />
        </Ico>
        Search quests, places, friends
      </Link>
      <Link className="cp lg sur" href="/streak">
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4ff3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22c4 0 7-2.8 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.2 3 7 7 7z" />
        </svg>
        {top.streak}
      </Link>
      <Link className="cp lg sur mono" href="/shop">
        <span className="lime">{fmt(top.points)}</span>
        {" pts"}
      </Link>
      <Link className="ib line" href="/inbox" aria-label="Inbox">
        <Ico size={20} d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20a2 2 0 0 0 4 0" />
      </Link>
    </>
  );
}

function Face({ p }: { p: Person }) {
  return (
    <Link className="col ac g4" href={p.href} style={{ flex: "0 0 auto", minWidth: "64px" }}>
      <span className="av" aria-hidden="true" style={{ width: "56px", height: "56px", background: p.colour, fontSize: "23px" }}>
        {p.initials}
      </span>
      <span className="b f14">{p.name}</span>
      {p.active ? (
        <span className="rw g4 f12 ok">
          <i style={{ width: "7px", height: "7px", borderRadius: "9px", background: "#3ddc84", display: "block" }} />
          here
        </span>
      ) : (
        <span className="rw g4 f12 mut">{p.level}</span>
      )}
    </Link>
  );
}

export function FriendStrip({ data }: { data: FriendsData }) {
  const people = [data.me, ...data.friends];
  return (
    <div className="rw" style={{ gap: "18px", overflowX: "auto", justifyContent: people.length <= 5 ? "space-between" : "flex-start" }}>
      {people.map((p) => (
        <Face key={p.id} p={p} />
      ))}
      {data.friends.length === 0 ? (
        <span className="mut f14 f1" style={{ alignSelf: "center" }}>
          No friends yet. Add one with an invite code or send your link.
        </span>
      ) : null}
    </div>
  );
}

export function TeamCard({ data }: { data: FriendsData }) {
  const t = data.teamQuest;
  if (!t) return null;
  return (
    <div className="card vio col g12" style={{ padding: "18px" }}>
      <div className="rw jb f13 sb">
        <span>Team quest</span>
        <span className="mono">+{fmt(t.each)} each</span>
      </div>
      <h2 className="dsp f26">{t.title}</h2>
      <div className="rw" style={{ gap: "5px" }}>
        {t.members.map((m, i) => (
          <i key={i} className="f1" title={m.name} style={{ height: "8px", borderRadius: "99px", background: m.done ? "#100c24" : "rgba(16,12,36,.16)" }} />
        ))}
      </div>
      <span className="f13 sb">{t.line}</span>
      <Link className="bt dark full" href={t.href}>
        <Ico>
          <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
          <circle cx="12" cy="13" r="3.5" />
        </Ico>
        Open the team quest
      </Link>
    </div>
  );
}

const BOARDS = [
  { key: "week", label: "This week", unit: "XP this week" },
  { key: "season", label: "Season", unit: "season XP" },
  { key: "all", label: "All time", unit: "total XP" },
] as const;

export function Leaderboard({ data }: { data: FriendsData }) {
  const unit = BOARDS.find((b) => b.key === data.board)?.unit;
  return (
    <div className="col g10">
      <div className="rw jb">
        <div className="sg sm">
          {BOARDS.map((b) => (
            <Link key={b.key} href={`/friends?by=${b.key}`} scroll={false} style={{ display: "contents" }} aria-current={b.key === data.board ? "true" : undefined}>
              <span className={b.key === data.board ? "on" : ""}>{b.label}</span>
            </Link>
          ))}
        </div>
        <span className="mut f13">{unit}</span>
      </div>
      <div className="card" style={{ padding: "4px 14px" }}>
        {data.rows.map((r, i) => (
          <Link key={r.id} className="rw g12" href={r.href} style={{ padding: "12px 4px", borderTop: i ? "1px solid #3a3368" : undefined }}>
            <span className="mono f14 mut" style={{ width: "18px" }}>{r.rank}</span>
            <span className="av" aria-hidden="true" style={{ width: "36px", height: "36px", background: r.colour, fontSize: "15px" }}>
              {r.initials}
            </span>
            <span className="col f1">
              <span className={"b" + (r.me ? " lime" : "")}>{r.name}</span>
              <span className="mut f12">{r.level}</span>
            </span>
            <span className={"mono " + (r.me ? "lime" : "")}>{fmt(r.score)}</span>
          </Link>
        ))}
      </div>
      <AddFriendForm />
    </div>
  );
}

export function ActivityCard({ data }: { data: FriendsData }) {
  return (
    <div className="card" style={{ padding: "16px 18px 8px" }}>
      <div className="rw jb" style={{ marginBottom: "4px" }}>
        <span className="b f16">Activity</span>
      </div>
      {data.activity.length === 0 ? (
        <p className="mut f14" style={{ padding: "10px 0 12px" }}>
          Nothing yet. When a friend finishes a quest it shows up here.
        </p>
      ) : null}
      {data.activity.map((a) => (
        <div key={a.id} className="rw g12" style={{ padding: "10px 0" }}>
          <span className="av" aria-hidden="true" style={{ width: "34px", height: "34px", background: a.colour, fontSize: "14px" }}>
            {a.initials}
          </span>
          <span className="col f1">
            <span className="f14">
              <span className="b">{a.name}</span>
              {a.text}
            </span>
            <span className="mut f12">{a.when}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

/* ---------- friend profile ---------- */

export function FriendHead({ data }: { data: FriendData }) {
  const f = data.friend;
  return (
    <div className="col ac g10 tc">
      <span className="av" aria-hidden="true" style={{ width: "96px", height: "96px", background: f.colour, fontSize: "40px" }}>
        {f.initials}
      </span>
      <h1 className="dsp f36">{f.name}</h1>
      <div className="rw g8">
        <span className="cp sun">
          <Ico size={14}>
            <circle cx="12" cy="15" r="5" />
            <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
          </Ico>
          {f.level}
        </span>
        {f.active ? (
          <span className="cp ok">
            <Ico size={14}>
              <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
              <circle cx="12" cy="10" r="2.5" />
            </Ico>
            At {data.eventName} now
          </span>
        ) : (
          <span className="cp mono">{fmt(f.xp)} XP</span>
        )}
      </div>
    </div>
  );
}

export function FriendStats({ data }: { data: FriendData }) {
  const cells = [
    { n: data.quests, label: "quests" },
    { n: data.friend.streak, label: "day streak" },
    { n: data.badges.length, label: "badges" },
  ];
  return (
    <div className="gr c3" style={{ gap: "10px" }}>
      {cells.map((c) => (
        <div key={c.label} className="card col ac" style={{ padding: "14px 6px", borderRadius: "18px" }}>
          <span className="mono f24">{fmt(c.n)}</span>
          <span className="mut f12">{c.label}</span>
        </div>
      ))}
    </div>
  );
}

export function ChallengeLink({ data }: { data: FriendData }) {
  return (
    <Link className="bt full" href="/proof/friend">
      <Ico d="M13 2L4 14h7l-1 8 9-12h-7z" />
      Challenge {data.friend.name} to a quest
    </Link>
  );
}

export function RemoveFriend({ data }: { data: FriendData }) {
  return (
    <form action={removeFriend}>
      <input type="hidden" name="id" value={data.friend.id} />
      <button type="submit" className="bt full sec md">
        Remove friend
      </button>
    </form>
  );
}

export function SharedQuests({ data }: { data: FriendData }) {
  return (
    <div className="col g10">
      <span className="lab">You both did</span>
      {data.shared.length === 0 ? <span className="mut f14">No quest in common yet. Challenge {data.friend.name} to one.</span> : null}
      {data.shared.map((q) => (
        <Link key={q.id} className="card rw g12" href={q.href} style={{ padding: "10px", borderRadius: "20px" }}>
          <img className="th" src={media(q.img)} alt="" style={{ width: "60px", height: "60px", borderRadius: "14px", objectPosition: "center" }} />
          <span className="col f1 g6">
            <span className="rw jb g8">
              <span className="b el">{q.title}</span>
            </span>
            <span className="mut f13 el">{q.line}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}

export function BadgeRow({ data }: { data: FriendData }) {
  return (
    <div className="col g10">
      <span className="lab">Badges</span>
      {data.badges.length === 0 ? <span className="mut f14">No badges yet.</span> : null}
      <div className="rw g10" style={{ flexWrap: "wrap" }}>
        {data.badges.map((b) => (
          <span key={b.id} className="it" title={b.name} aria-label={b.name} style={{ width: "52px", height: "52px", borderRadius: "99px", background: b.colour, color: "#100c24" }}>
            <Ico size={24}>
              <circle cx="12" cy="15" r="5" />
              <path d="M9 10L6 3h4l2 4 2-4h4l-3 7" />
            </Ico>
          </span>
        ))}
      </div>
    </div>
  );
}

export function PrivacyNote() {
  return (
    <div className="rw g10 f13 mut as">
      <Ico size={15} d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
      <span className="f1">Friends see a first name, a colour, the level and badges. Never your location outside an event.</span>
    </div>
  );
}
