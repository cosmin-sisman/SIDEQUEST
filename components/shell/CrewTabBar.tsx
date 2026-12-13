import Link from "next/link";
import { Ic, P } from "@/features/crew/ui";

// Generated from the design (tabbar). `active` is the label of the current nav item.
export function CrewTabBar({ active }: { active?: string }) {
  const tab = (label: string, href: string, d: string) => (
    <Link href={href} className={"tab" + (active === label ? " on" : "")}>
      <Ic d={d} size={22} />
      <span>{label}</span>
    </Link>
  );
  return (
    <nav className="tabbar" aria-label="Main">
      {tab("Scan", "/crew/scan", P.scan)}
      {tab("Stand", "/crew/station", P.stand)}
      {tab("Shift", "/crew?shift=1", P.person)}
    </nav>
  );
}
