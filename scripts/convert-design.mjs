// Converts the design's static artboards (design-ref/Sq<View>{M,D}.dc.html) into React
// components (screens/Sq<View>{M,D}.tsx), one page per view (app/<route>/page.tsx) and one
// global stylesheet (app/design.css). Run once to bootstrap; screens are edited by hand after.
//   node scripts/convert-design.mjs [--force]   (--force overwrites existing screens/pages)
import fs from "node:fs";
import path from "node:path";
import { parse, NodeType } from "node-html-parser";
import { ROUTES } from "./routes.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const REF = path.join(ROOT, "design-ref");
const FORCE = process.argv.includes("--force");
const routeOf = Object.fromEntries(ROUTES.map(([n, r]) => [n, r]));

const ATTR = {
  class: "className", "stroke-width": "strokeWidth", "stroke-linecap": "strokeLinecap",
  "stroke-linejoin": "strokeLinejoin", "stroke-dasharray": "strokeDasharray",
  "stroke-dashoffset": "strokeDashoffset", "stroke-opacity": "strokeOpacity",
  "fill-opacity": "fillOpacity", "text-anchor": "textAnchor", "font-size": "fontSize",
  "font-family": "fontFamily", "font-weight": "fontWeight", "vector-effect": "vectorEffect",
  "clip-path": "clipPath", "fill-rule": "fillRule", "clip-rule": "clipRule", for: "htmlFor",
  tabindex: "tabIndex", colspan: "colSpan", rowspan: "rowSpan",
};
const VOID = new Set(["img", "br", "hr", "input", "path", "circle", "rect", "line", "ellipse", "polyline", "polygon"]);

function splitDecls(s) {
  const out = []; let depth = 0, cur = "";
  for (const ch of s) {
    if (ch === "(") depth++; if (ch === ")") depth--;
    if (ch === ";" && depth === 0) { out.push(cur); cur = ""; } else cur += ch;
  }
  if (cur.trim()) out.push(cur);
  return out;
}
function styleObj(s) {
  const parts = [];
  for (const d of splitDecls(s)) {
    const i = d.indexOf(":"); if (i < 0) continue;
    let k = d.slice(0, i).trim(); const v = d.slice(i + 1).trim(); if (!k || !v) continue;
    if (!k.startsWith("--")) k = k.replace(/^-(webkit|moz|ms)-/, (_, p) => p[0].toUpperCase() + p.slice(1) + "-").replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    parts.push(`${/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)}: ${JSON.stringify(v)}`);
  }
  return `{{ ${parts.join(", ")} }}`;
}
function hrefFor(h) {
  const m = h.match(/^Sq([A-Za-z0-9]+?)([MD])?\.dc\.html(#.*)?$/);
  if (!m) return h;
  return routeOf[m[1]] ?? "#";
}
function attrs(el, extra = {}) {
  const out = []; let isLink = false;
  const raw = el.rawAttrs || "";
  for (const m of raw.matchAll(/([^\s=]+)(?:="([^"]*)")?/g)) {
    const name = m[1]; let val = m[2] ?? "";
    val = val.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    if (name === "style") { out.push(`style=${styleObj(val)}`); continue; }
    if (name === "href" && el.rawTagName === "a") { val = hrefFor(val); isLink = val.startsWith("/"); }
    if (name === "src" && val.startsWith("/_blob/")) { out.push(`src={media("${val.slice(7)}.jpg")}`); usesMedia = true; continue; }
    const key = ATTR[name] ?? name;
    if (key in extra) continue;
    out.push(/["{}\n\\]/.test(val) ? `${key}={${JSON.stringify(val)}}` : `${key}="${val}"`);
  }
  for (const [k, v] of Object.entries(extra)) out.push(`${k}=${v}`);
  return { str: out.length ? " " + out.join(" ") : "", isLink };
}
function textJsx(t) {
  if (/^[^{}<>&"'\\]+$/.test(t) && t === t.trim() && !/\s{2,}/.test(t)) return t;
  return `{${JSON.stringify(t)}}`;
}

// ---- shared shells: the tab bar and the two sidebars repeat on every screen; emit one component each
const LINK_CLS = { tabbar: "tab", dside: "dnav", cside: "cnav" };
const SHELL_COMP = {
  tabbar: { "Today|Quests|Map|Rewards|You": "FanTabBar", "Overview|Live|Quests|Review|More": "ConsoleTabBar", "Scan|Stand|Shift": "CrewTabBar", "Home|Quests|Report": "BrandTabBar" },
  dside: { "Today|Quests|Map|Rewards|Friends|Season|Aurora": "FanSidebar" },
  cside: { "Overview|Live ops|Quests|Seasons|Places|Rewards|Moderation|Fraud|Partners|Analytics|Fans|Push|Team|Integrations": "ConsoleSidebar", "Home|Quests|Report": "BrandSidebar" },
};
const shells = { tabbar: new Map(), dside: new Map(), cside: new Map() };
function navLabel(a) {
  return a.childNodes
    .filter((n) => n.nodeType === NodeType.TEXT_NODE || (n.rawTagName === "span" && !/\b(cp|live)\b/.test(n.getAttribute("class") || "")))
    .map((n) => n.text).join(" ").replace(/\s+/g, " ").trim();
}
function shellInfo(el, kind) {
  const links = el.querySelectorAll(`a.${LINK_CLS[kind]}`);
  const active = links.find((a) => /\bon\b/.test(a.getAttribute("class") || ""));
  return { sig: links.map(navLabel).join("|"), active: active ? navLabel(active) : "" };
}

let usesLink = false, usesMedia = false;
function emit(node, depth, ctx) {
  const pad = "  ".repeat(depth);
  if (node.nodeType === NodeType.TEXT_NODE) {
    const t = node.text; if (!t) return "";
    if (!t.trim()) return t.includes(" ") ? `${pad}{" "}\n` : "";
    return `${pad}${textJsx(t)}\n`;
  }
  if (node.nodeType !== NodeType.ELEMENT_NODE) return "";
  const tag = node.rawTagName;
  const cls = (node.getAttribute("class") || "").split(/\s+/);
  if (!ctx.inShell) {
    for (const kind of Object.keys(LINK_CLS)) {
      if (!cls.includes(kind)) continue;
      const info = shellInfo(node, kind); const canon = (ctx.canon[kind] || []).find((c) => c.sig === info.sig);
      if (canon) {
        ctx.shellImports.add(canon.comp);
        return `${pad}<${canon.comp} active=${JSON.stringify(info.active)} />\n`;
      }
    }
  }
  const extra = {};
  if (ctx.inShell && tag === "a" && cls.includes(ctx.inShell)) {
    const base = cls.filter((c) => c !== "on").join(" ");
    extra.className = `{${JSON.stringify(base)} + (active === ${JSON.stringify(navLabel(node))} ? " on" : "")}`;
  }
  const a = attrs(node, extra);
  let T = tag;
  if (tag === "a" && a.isLink) { T = "Link"; usesLink = true; }
  const kids = node.childNodes.map((c) => emit(c, depth + 1, ctx)).join("");
  if (VOID.has(tag) || !kids.trim()) return `${pad}<${T}${a.str} />\n`;
  return `${pad}<${T}${a.str}>\n${kids}${pad}</${T}>\n`;
}

function load(name) {
  const f = path.join(REF, `${name}.dc.html`);
  if (!fs.existsSync(f)) return null;
  const html = fs.readFileSync(f, "utf8");
  const body = html.slice(html.indexOf("</helmet>") + 9, html.indexOf("</x-dc>"));
  const css = (html.match(/<style>([\s\S]*?)<\/style>/) || [])[1] ?? "";
  const root = parse(body, { comment: false }).childNodes.find((n) => n.nodeType === NodeType.ELEMENT_NODE);
  return { root, css };
}

// ---- pass 1: collect css + shell signatures
const cssRules = new Set();
const views = [];
for (const [name, route, zone] of ROUTES) {
  const v = { name, route, zone };
  for (const variant of ["M", "D"]) {
    const doc = load(`Sq${name}${variant}`); if (!doc) { console.warn("missing", name, variant); continue; }
    v[variant] = doc;
    for (const line of doc.css.split("\n").map((l) => l.trim()).filter(Boolean)) cssRules.add(line);
    for (const kind of Object.keys(LINK_CLS)) {
      for (const el of doc.root.querySelectorAll(`.${kind}`)) {
        const info = shellInfo(el, kind);
        const e = shells[kind].get(info.sig) ?? { n: 0, el };
        e.n++; shells[kind].set(info.sig, e);
      }
    }
  }
  views.push(v);
}
const canon = {};
for (const kind of Object.keys(shells)) {
  const sorted = [...shells[kind].entries()].sort((a, b) => b[1].n - a[1].n);
  console.log(`shell ${kind}:`, sorted.map(([s, e]) => `${e.n}x [${s}]`).join("  ||  "));
  canon[kind] = sorted.filter(([sig]) => SHELL_COMP[kind][sig]).map(([sig, e]) => ({ sig, el: e.el, comp: SHELL_COMP[kind][sig] }));
}

const write = (rel, content, always = false) => {
  const f = path.join(ROOT, rel);
  if (!always && !FORCE && fs.existsSync(f)) return false;
  fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, content); return true;
};

// ---- shells
for (const kind of Object.keys(canon)) for (const c of canon[kind]) {
  usesMedia = false;
  const jsx = emit(c.el, 2, { inShell: LINK_CLS[kind], canon: {}, shellImports: new Set() });
  write(`components/shell/${c.comp}.tsx`, `import Link from "next/link";\n${usesMedia ? 'import { media } from "@/lib/media";\n' : ""}\n// Generated from the design (${kind}). \`active\` is the label of the current nav item.\nexport function ${c.comp}({ active }: { active?: string }) {\n  return (\n${jsx}  );\n}\n`);
}

// ---- pass 2: screens + pages
let nScreens = 0, nPages = 0;
for (const v of views) {
  for (const variant of ["M", "D"]) {
    if (!v[variant]) continue;
    usesLink = false; usesMedia = false;
    const ctx = { canon, shellImports: new Set() };
    const jsx = emit(v[variant].root, 2, ctx);
    const comp = `Sq${v.name}${variant}`;
    const imports = [usesLink ? `import Link from "next/link";` : null, usesMedia ? `import { media } from "@/lib/media";` : null, ...[...ctx.shellImports].map((c) => `import { ${c} } from "@/components/shell/${c}";`)].filter(Boolean).join("\n");
    if (write(`screens/${comp}.tsx`, `${imports}${imports ? "\n\n" : ""}// Design: design-ref/${comp}.dc.html (${variant === "M" ? "phone, 390" : "desktop, 1440"})\nexport default function ${comp}() {\n  return (\n${jsx}  );\n}\n`)) nScreens++;
  }
  const dir = v.route === "/" ? "app" : `app${v.route}`;
  const m = v.M ? `Sq${v.name}M` : null, d = v.D ? `Sq${v.name}D` : null;
  const page = `import { Responsive } from "@/components/Responsive";\n${m ? `import ${m} from "@/screens/${m}";\n` : ""}${d ? `import ${d} from "@/screens/${d}";\n` : ""}\nexport default function Page() {\n  return <Responsive m={${m ? `<${m} />` : "null"}} d={${d ? `<${d} />` : "null"}} />;\n}\n`;
  if (write(`${dir}/page.tsx`, page, v.route === "/")) nPages++;
}

// ---- css
const css = [...cssRules].filter((l) => !l.startsWith("body{")).join("\n");
write("app/design.css", `/* Generated from the design's shared stylesheet (union of all artboards). */\n${css}\n`, true);
console.log(`screens written: ${nScreens}, pages written: ${nPages}, css rules: ${cssRules.size}`);
