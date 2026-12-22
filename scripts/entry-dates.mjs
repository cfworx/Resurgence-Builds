/**
 * Keeps src/data/entry-dates.json: the day each database entry's own data last changed. The entry pages show it as
 * "Page updated", and it is their dateModified and, through inject-lastmod.mjs, their date in the sitemap.
 *
 * Until December 2026 all 334 entries showed one date typed into site-config.ts (October 29), though 68 of them had
 * changed since. So nobody has to remember now: astro.config.mjs runs this at the start of every build, and an entry
 * whose data no longer matches its fingerprint gets the day of the build. Build before you push, as always, and commit
 * the file together with the data. A build with no data changes leaves every date alone. Cloudflare can't save the file,
 * and a day given there would move with every deploy, so its builds only warn and show the dates on file.
 *
 * An entry's data is its record in src/data/, its notes, and the talent lists its page shows. Things that come from
 * elsewhere (the builds that mention it, drop odds, the page template) don't count: they have dates of their own.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const dataDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data');
const file = path.join(dataDir, 'entry-dates.json');
const read = (name) => JSON.parse(fs.readFileSync(path.join(dataDir, name), 'utf8'));
const toSlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const SECTIONS = {
  'weapons': { data: 'standard-weapons.json' },
  'exotic-weapons': { data: 'exotic-weapons.json' },
  'weapon-talents': { data: 'weapon-talents.json', notes: 'weapon-talent-notes.json' },
  'os-protocols': { data: 'os-protocols.json' },
  'skill-mod-combos': { data: 'skill-mod-combos.json', notes: 'skill-mod-combo-notes.json' },
  'gear-set-effects': { data: 'gear-set-effects.json' },
};

/** The same data always gives the same text, whatever order its keys are in. */
const stable = (v) => Array.isArray(v) ? `[${v.map(stable).join()}]`
  : v && typeof v === 'object' ? `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${stable(v[k])}`).join()}}`
  : JSON.stringify(v) ?? 'null';

/** "weapons/p90" -> a short fingerprint of everything on file about it. */
export function fingerprints() {
  const sources = read('weapon-talent-sources.json').talents;
  const pools = {}; // weapon -> the talents whose Source list has it
  for (const [talent, { weapons }] of Object.entries(sources)) for (const w of weapons) (pools[w.slug] ??= []).push(talent);
  const out = {};
  for (const [section, { data, notes }] of Object.entries(SECTIONS)) {
    const noted = notes ? read(notes) : {};
    for (const entry of read(data)) {
      const slug = toSlug(entry.name);
      const parts = [entry, noted[slug]];
      if (section === 'weapons') parts.push([...(pools[slug] ?? [])].sort());
      if (section === 'weapon-talents') parts.push((sources[slug]?.weapons ?? []).map((w) => w.slug).sort());
      out[`${section}/${slug}`] = crypto.createHash('sha1').update(stable(parts)).digest('hex').slice(0, 10);
    }
  }
  return out;
}

export function refreshEntryDates() {
  const saved = read('entry-dates.json');
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
  const entries = {};
  const changed = [];
  for (const [key, print] of Object.entries(fingerprints())) {
    const [date, was] = saved.entries[key] ?? [];
    if (was !== print) changed.push(key);
    entries[key] = [was === print ? date : today, print];
  }
  if (!changed.length && Object.keys(saved.entries).length === Object.keys(entries).length) return;
  if (process.env.CF_PAGES) {
    console.warn(`entry-dates: src/data/entry-dates.json is behind the data (${changed.join(', ') || 'entries removed'}). Run npm run build and commit it.`);
    return;
  }
  const lines = Object.entries(entries).map(([k, v]) => `    ${JSON.stringify(k)}: ${JSON.stringify(v)}`);
  fs.writeFileSync(file, `{\n  "_about": ${JSON.stringify(saved._about)},\n  "entries": {\n${lines.join(',\n')}\n  }\n}\n`);
  console.log(`entry-dates: ${changed.length} database ${changed.length === 1 ? 'entry' : 'entries'} changed, dated ${today}. Commit src/data/entry-dates.json with the data.`);
}
