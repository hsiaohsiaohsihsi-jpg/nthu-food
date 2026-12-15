// 黃宇吃東西：commit 之後自動把 shops.json 的變更寫進 changelog.json
// 由 .githooks/post-commit 呼叫，不用手動執行。
const { execSync } = require("child_process");
const fs = require("fs");

// ===== 設定 =====
const RECORD_RATING = true;   // 星等變動要不要記（false = 不記）
// =================

const sh = c => { try { return execSync(c, { encoding: "utf8", stdio: ["pipe", "pipe", "ignore"], maxBuffer: 64 << 20 }); } catch { return null; } };
const load = rev => { const t = sh(`git show ${rev}:shops.json`); if (!t) return null; const j = JSON.parse(t); return Array.isArray(j) ? { areas: [], shops: j } : j; };

const now = load("HEAD"), old = load("HEAD~1");
const msg = (sh("git log -1 --format=%B") || "").trim();
const items = [];

// 公告：commit 訊息開頭寫「公告:」或「公告：」就會寫進去，多行可以用「；」分開
const m = msg.match(/^公告\s*[:：]\s*([\s\S]+)/);
if (m) m[1].split(/[；\n]/).map(s => s.trim()).filter(Boolean).forEach(s => items.push(s));

if (now && old) {
  const A = new Map(old.shops.map(x => [x.k, x])), B = new Map(now.shops.map(x => [x.k, x]));
  const L = k => `[[${k}]]`, list = { 新增: [], 新照片: [], 營業時間更新: [], 地址更新: [], 短評更新: [], 價位更新: [] };
  const moves = {};
  const eq = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
  for (const [k, x] of B) {
    const o = A.get(k);
    if (!o) { list.新增.push(L(k)); continue; }
    if (o.n !== x.n) items.push(`${L(k)} 改名（原本叫${o.n}）`);
    if (o.a !== x.a) (moves[o.a + "\u0000" + x.a] ||= []).push(k);
    if (RECORD_RATING && o.r !== x.r) items.push(`${L(k)} 星等 ${o.r ?? "未評"} → ${x.r ?? "未評"}`);
    if ((x.imgs || []).some(s => !(o.imgs || []).includes(s))) list.新照片.push(L(k));
    if (!eq(o.h, x.h) || !eq(o.o, x.o)) list.營業時間更新.push(L(k));
    if (o.ad !== x.ad) list.地址更新.push(L(k));
    if (["g", "b", "f"].some(f => (o[f] || "") !== (x[f] || "")) && (x.g || x.b || x.f)) list.短評更新.push(L(k));
    if (!(o.post || "").trim() && (x.post || "").trim()) items.push(`${L(k)} 寫了長文心得`);
    else if ((o.post || "") !== (x.post || "") && (x.post || "").trim()) list.短評更新.includes(L(k)) || list.短評更新.push(L(k));
    if (o.p !== x.p) list.價位更新.push(L(k));
  }
  for (const [k, o] of A) if (!B.has(k)) items.push(`移除${o.n}`);
  const an = new Set((old.areas || []).map(a => a.n)), bn = new Set((now.areas || []).map(a => a.n));
  const renamed = new Set(), born = new Set();
  for (const [key, ks] of Object.entries(moves)) {
    const [from, to] = key.split("\u0000");
    const gone = !bn.has(from), whole = old.shops.filter(x => x.a === from).length === ks.length;
    if (gone && whole && !an.has(to) && !renamed.has(from) && !born.has(to)) { items.push(`地區改名：${from} → ${to}`); renamed.add(from); born.add(to); }
    else if (ks.length > 3) items.push(`${ks.length} 家從${from}移到${to}：${ks.map(L).join("、")}`);
    else ks.forEach(k => items.push(`${L(k)} 從${from}移到${to}`));
  }
  [...bn].filter(n => !an.has(n) && !born.has(n)).forEach(n => items.push(`新增地區：${n}`));
  [...an].filter(n => !bn.has(n) && !renamed.has(n)).forEach(n => items.push(`拿掉地區：${n}`));
  for (const [key, v] of Object.entries(list)) if (v.length) items.push(`${key}：${v.join("、")}`);
}

if (!items.length) process.exit(0);

// 寫進 changelog.json：同一天合併成一則，「新照片：」這類清單會合併店家
const d = new Date(), day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
let log = [];
try { log = JSON.parse(fs.readFileSync("changelog.json", "utf8")); } catch {}
let e = log.find(x => x.d === day);
if (!e) { e = { d: day, items: [] }; log.unshift(e); log.sort((a, b) => b.d.localeCompare(a.d)); }
for (const it of items) {
  const mm = it.match(/^(新增|新照片|營業時間更新|地址更新|短評更新|價位更新)：(.+)$/);
  if (mm) {
    const ex = e.items.findIndex(s => s.startsWith(mm[1] + "："));
    if (ex >= 0) {
      const ks = [...new Set([...e.items[ex].slice(mm[1].length + 1).split("、"), ...mm[2].split("、")])];
      e.items[ex] = `${mm[1]}：${ks.join("、")}`; continue;
    }
  }
  if (!e.items.includes(it)) e.items.push(it);
}
const q = JSON.stringify;
fs.writeFileSync("changelog.json", "[\n" + log.map(x => ` {"d": ${q(x.d)}, "items": [\n` + x.items.map(i => "  " + q(i)).join(",\n") + "\n ]}").join(",\n") + "\n]\n");
console.log("changelog：寫入 " + items.length + " 條（" + day + "）");
process.exit(10); // 告訴 hook：有改，要把 changelog 補進這次 commit
