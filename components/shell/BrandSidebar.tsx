import Link from "next/link";
import { resolveBrand } from "@/features/brand/queries";
import { Ic, Logo, P } from "@/features/crew/ui";
import { db } from "@/lib/supabase/admin";
import { getStaff } from "@/lib/session";

const NAV = [
  { label: "Home", href: "/brand", d: "M4 11l8-7 8 7v9h-5v-6H9v6H4z" },
  { label: "Quests", href: "/brand/new", d: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.500 8.500l-2 5-5 2 2-5z" },
  { label: "Report", href: "/brand/report", d: "M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3" },
];
const ROLE: Record<string, string> = { brand: "Brand manager", owner: "Owner", organizer: "Organizer" };

// Generated from the design (cside). `active` is the label of the current nav item.
export async function BrandSidebar({ active }: { active?: string }) {
  const staff = await getStaff();
  const brand = staff ? await resolveBrand(staff) : "Partner";
  const event = (await db().from("events").select("name").eq("status", "live").limit(1).maybeSingle()).data;
  return (
    <aside className="cside" style={{ minHeight: "100vh", position: "sticky", top: 0, alignSelf: "start", height: "100vh", boxSizing: "border-box" }}>
      <span style={{ padding: "6px 10px 16px", display: "block" }}>
        <Logo box={28} font={18} />
      </span>
      <span className="rw g10" style={{ padding: "8px 10px", borderRadius: "14px", background: "#1b1638", border: "1px solid #3a3368", marginBottom: "6px" }}>
        <span className="it dsp f16" style={{ width: "34px", height: "34px", borderRadius: "10px", background: "#ff5b3a", color: "#100c24" }}>
          {brand.slice(0, 1).toLowerCase()}
        </span>
        <span className="col f1">
          <span className="b f14">{brand}</span>
          <span className="mut f12">{event?.name ? `Partner at ${event.name}` : "Partner"}</span>
        </span>
      </span>
      <span className="cnavl">{brand}</span>
      {NAV.map((n) => (
        <Link key={n.label} href={n.href} className={"cnav" + (active === n.label ? " on" : "")}>
          <Ic d={n.d} />
          {n.label}
        </Link>
      ))}
      <span className="f1" />
      <Link href="/logout" className="rw g10" style={{ padding: "10px" }} aria-label="Sign out">
        <span className="av" aria-hidden="true" style={{ width: "32px", height: "32px", background: "#ffc83a", fontSize: "13px" }}>
          {(staff?.name ?? "?").slice(0, 1).toUpperCase()}
        </span>
        <span className="col f1">
          <span className="b f13">{staff?.name ?? ""}</span>
          <span className="mut f12">{ROLE[staff?.role ?? ""] ?? "Staff"}</span>
        </span>
        <Ic d={P.out} size={16} stroke="#a9a3c9" />
      </Link>
    </aside>
  );
}
