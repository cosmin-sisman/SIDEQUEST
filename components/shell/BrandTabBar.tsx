import Link from "next/link";
import { Ic } from "@/features/crew/ui";

// Generated from the design (tabbar). `active` is the label of the current nav item.
export function BrandTabBar({ active }: { active?: string }) {
  const tab = (label: string, href: string, d: string) => (
    <Link href={href} className={"tab" + (active === label ? " on" : "")}>
      <Ic d={d} size={22} />
      <span>{label}</span>
    </Link>
  );
  return (
    <nav className="tabbar" aria-label="Main">
      {tab("Home", "/brand", "M4 11l8-7 8 7v9h-5v-6H9v6H4z")}
      {tab("Quests", "/brand/new", "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.500 8.500l-2 5-5 2 2-5z")}
      {tab("Report", "/brand/report", "M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3")}
    </nav>
  );
}
