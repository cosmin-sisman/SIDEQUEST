import { brandData } from "@/features/brand/queries";
import { BRAND_ROLES, requireStaff } from "@/lib/session";

const cell = (v: string | number) => {
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/** The partner report as a CSV file: totals, quests, prizes and the daily numbers, straight from the database. */
export async function GET(req: Request) {
  const staff = await requireStaff(BRAND_ROLES);
  const b = await brandData(staff, new URL(req.url).searchParams.get("brand") ?? undefined);
  const rows: (string | number)[][] = [
    ["Report", b.brand, b.eventName, b.day],
    [],
    ["Totals"],
    ["Fans reached", "Started", "Finished", "Tickets issued", "Tickets redeemed", "Redeem rate %", "Stock left", "Stock total"],
    [b.kpis.reach, b.kpis.started, b.kpis.finished, b.kpis.issued, b.kpis.redeemed, b.kpis.rate, b.kpis.stock, b.kpis.total],
    [],
    ["Quests"],
    ["Id", "Title", "Status", "Form", "Steps", "Started", "Finished"],
    ...b.quests.map((q) => [q.id, q.title, q.status, q.form, q.steps, q.started, q.finished]),
    [],
    ["Prizes"],
    ["Id", "Name", "Stock", "Total", "Held", "Issued", "Redeemed"],
    ...b.rewards.map((r) => [r.id, r.name, r.stock, r.total, r.held, r.issued, r.redeemed]),
    [],
    ["By day"],
    ["Day", "Completions", "Redeemed"],
    ...b.daily.map((d) => [d.day, d.completions, d.redeemed]),
    [],
    ["By place"],
    ["Place", "Completions"],
    ...b.places.map((p) => [p.name, p.n]),
  ];
  const csv = rows.map((r) => r.map(cell).join(",")).join("\n") + "\n";
  const name = `sidequest-${b.brand.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-report-${b.day}.csv`;
  return new Response(csv, { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="${name}"`, "cache-control": "no-store" } });
}
