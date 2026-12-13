// Smoke test: signs in as each demo role through the development helper and requests every route.
// Run against a dev server: node scripts/smoke.mjs [http://localhost:3000]
import { ROUTES } from "./routes.mjs";

const base = process.argv[2] ?? "http://localhost:3000";
const ROLE = {
  onboarding: null, states: null, home: "fan", quests: "fan", proofs: "fan", rewards: "fan", friends: "fan", account: "fan",
  crew: "crew", console: "organizer", builder: "organizer", brand: "brand",
};
const PUBLIC = new Set(["/wall"]);
const AS = { "/artist": "artist" };

async function jar(as) {
  const res = await fetch(`${base}/api/dev/login?as=${as}`, { redirect: "manual" });
  const cookies = res.headers.getSetCookie().map((c) => c.split(";")[0]).join("; ");
  if (!cookies) console.log(`!! could not sign in as ${as}: ${res.status} ${(await res.text()).slice(0, 120)}`);
  return cookies;
}

const jars = {};
for (const as of ["fan", "organizer", "brand", "artist", "crew"]) jars[as] = await jar(as);

let bad = 0;
const rows = [];
for (const [view, route, zone] of ROUTES) {
  const as = PUBLIC.has(route) ? null : (AS[route] ?? ROLE[zone] ?? null);
  const res = await fetch(base + route, { redirect: "manual", headers: as ? { cookie: jars[as] } : {} });
  const body = res.status === 200 ? await res.text() : "";
  const broken = res.status >= 500 || /Application error|__next_error__|Unhandled Runtime Error|NEXT_HTTP_ERROR_FALLBACK;404/.test(body);
  const where = res.headers.get("location") ?? "";
  const note = broken ? "BROKEN" : res.status >= 300 && res.status < 400 ? `-> ${where.replace(base, "")}` : res.status === 404 ? "404" : "";
  if (broken || res.status === 404) bad++;
  rows.push(`${String(res.status).padEnd(4)} ${(as ?? "public").padEnd(10)} ${route.padEnd(34)} ${view.padEnd(16)} ${note}`);
}
console.log(rows.join("\n"));
console.log(`\n${ROUTES.length} routes, ${bad} broken`);
process.exit(bad ? 1 : 0);
