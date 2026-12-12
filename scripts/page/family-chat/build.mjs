// Builds the family chat's data from the live family tree page, using the page's own code, so the
// hosted chat answers exactly as the tree's built-in "Ask about the family" does. The page runs headless with
// Claude switched off. It calls the page's own fitContext, personBrief, relText, relate, researchEntries and
// ASK_SUGGEST, as named in the original page; rename them to match yours.
// Writes public/data/: context.txt (the tree brief the page sends Claude), meta.json, people.json
// (names for finding people), search.json, research.json, p/<id>.json (person_details) and
// r/<id>.json (what everyone is to that person, worked out by the page's relate/relText).
// Usage: node build.mjs <folder holding the live page files>   (prints "changed" or "same")
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const { chromium } = await import('playwright-core');   // npm i playwright-core, then npx playwright install chromium

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(process.argv[2] || '');
const OUT = path.join(HERE, 'public', 'data');
if (!fs.existsSync(path.join(SRC, 'index.html')) || !fs.existsSync(path.join(SRC, 'data.json'))) {
  console.error('usage: node build.mjs <folder with the live index.html and data.json>'); process.exit(2);
}

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
const browser = await chromium.launch();
const ctx = await browser.newContext();
await ctx.route('**/*', route => {
  const u = new URL(route.request().url());
  if (u.hostname !== 'family.local') return route.abort();
  const file = path.join(SRC, decodeURIComponent(u.pathname));
  if (!file.startsWith(SRC) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) return route.fulfill({ status: 404, body: '' });
  route.fulfill({ status: 200, contentType: MIME[path.extname(file)] || 'application/octet-stream', body: fs.readFileSync(file) });
});
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push(String(e.message).slice(0, 200)));
await page.addInitScript(() => { window.claude = { use: async () => null }; });
await page.goto('http://family.local/index.html', { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => typeof D !== 'undefined' && D && D.people && typeof BY !== 'undefined' && D.people.length &&
  typeof fitContext === 'function' && typeof relText === 'function' && typeof personBrief === 'function', null, { timeout: 120000 });
await page.waitForTimeout(2000);

const out = await page.evaluate(() => {
  let context = fitContext();
  const SEND_OLD = /If it can't be saved, say only people [A-Za-z]+ invites can send changes\./;
  // the hosted chat saves every send_to_claude, so drop the page's wording for viewers who can't save
  context = context.replace(SEND_OLD, "If it can't be saved, say so and ask them to try again later.");
  const TODAY = `Today is ${D.built}.`;
  // the brief's date is when the tree was built; the worker adds today's real date
  context = context.replace(TODAY, `The tree was last updated ${D.built}.`);

  const ids = D.people.map(p => p.id);
  const people = D.people.map(p => [p.id, p.name, p.knownAs || '', p.short || '', p.blood ? 1 : 0, p.relation || '']);
  const search = D.people.map(p => [p.id, [p.name, p.knownAs, p.born, p.died, p.bornIn, p.relation, ...(p.facts || [])].join(' ').toLowerCase()]);
  const research = researchEntries().map(e => ({
    date: e.date, what: e.what, where: e.where || '', how: e.how || '', result: e.result || '', outcome: e.outcome || '',
    ids: (e.people || []).filter(x => BY[x]), people: (e.people || []).filter(x => BY[x]).map(x => `${BY[x].name} (${x})`),
    links: (e.links || []).slice(0, 3).map(l => typeof l === 'string' ? l : `${l.label || 'Link'}: ${l.url}`)
  }));
  const briefs = {}, rels = {};
  for (const a of ids) {
    briefs[a] = personBrief(BY[a], true);
    const m = {};
    for (const b of ids) {
      if (a === b) continue;
      const t = relText(a, b); if (!t) continue;
      const r = relate(a, b);
      m[b] = r && r.path ? [t, r.path] : [t];
    }
    rels[a] = m;
  }
  return { context, people, search, research, briefs, rels,
    meta: { built: D.built, title: D.title || "Family tree", count: ids.length, suggest: ASK_SUGGEST } };
});
await browser.close();

// Write to a fresh folder, compare with the last build, then swap in.
const TMP = OUT + '.new';
fs.rmSync(TMP, { recursive: true, force: true });
fs.mkdirSync(path.join(TMP, 'p'), { recursive: true });
fs.mkdirSync(path.join(TMP, 'r'), { recursive: true });
const w = (f, s) => fs.writeFileSync(path.join(TMP, f), s);
w('context.txt', out.context);
w('meta.json', JSON.stringify(out.meta));
w('people.json', JSON.stringify(out.people));
w('search.json', JSON.stringify(out.search));
w('research.json', JSON.stringify(out.research));
for (const [id, b] of Object.entries(out.briefs)) w(`p/${id}.json`, JSON.stringify(b));
for (const [id, m] of Object.entries(out.rels)) w(`r/${id}.json`, JSON.stringify(m));

const digest = dir => {
  if (!fs.existsSync(dir)) return '';
  const h = crypto.createHash('sha256');
  const walk = d => fs.readdirSync(d).sort().forEach(f => {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p); else h.update(path.relative(dir, p) + '\0').update(fs.readFileSync(p));
  });
  walk(dir); return h.digest('hex');
};
const changed = digest(TMP) !== digest(OUT);
if (changed) { fs.rmSync(OUT, { recursive: true, force: true }); fs.renameSync(TMP, OUT); } else fs.rmSync(TMP, { recursive: true, force: true });
const bytes = f => fs.statSync(path.join(OUT, f)).size;
console.error(`people ${out.meta.count}, context ${bytes('context.txt')} bytes, research ${out.research.length} entries, page errors ${errors.length}${errors.length ? ': ' + errors.slice(0, 3).join(' | ') : ''}`);
console.log(changed ? 'changed' : 'same');
