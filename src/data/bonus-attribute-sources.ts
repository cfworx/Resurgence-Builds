/**
 * Where each bonus attribute comes from: gear sets, OS Protocols, talents, exotic weapons and skill mod combos, read
 * from the game's own texts in the data files beside this one. /database/bonus-attributes/ prints the rows, so a new set
 * or a changed talent shows up there without a second list to keep.
 * The build stops when a text names an attribute and no rule in `place()` says what the text does with it.
 */
import gearSets from './gear-set-effects.json';
import skillModCombos from './skill-mod-combos.json';
import weaponTalents from './weapon-talents.json';
import exoticWeapons from './exotic-weapons.json';
import bodyArmorTalents from './body-armor-talents.json';
import backpackTalents from './backpack-talents.json';
import osProtocols from './os-protocols.json';
import { fixPlurals } from '../utils/seo';
import { osProtocolHref, skillModHref, toSlug, weaponTalentHref } from '../utils/indexability.mjs';

export type SourceRow = { label: string; html: string };
type Item = { name: string; href: string; tag: string };
/** An item that gives the bonus under a condition, with the game's text (the bonus's name in <strong>) */
type Effect = Item & { value: string; top: number; html: string };
type Row = { always: { value: string; from: Item[] }[]; inFight: Effect[] };

const COOLDOWN = 'Skill Cooldown Recovery';
// The names the texts use, longest first: a piece of text counts for one line of this list
const NAMES: [string, string[]][] = [
  ['Weapon & Skill Critical Damage', ['Weapon Critical Hit Damage', 'Skill Critical Damage']],
  ["(?:Weapon|weapon's) Critical Hit Chance", ['Weapon Critical Hit Chance']],
  ['Skill Critical (?:Hit )?Chance', ['Skill Critical Chance']],
  ['Skill Critical (?:Hit )?Damage', ['Skill Critical Damage']],
  ['(?:Weapon )?Critical Hit Damage', ['Weapon Critical Hit Damage']],
  ['Weapon Multi-[Ss]hot Chance', ['Weapon Multi-Shot Chance']],
  ['Skill Multi-[Ss]hot Chance', ['Skill Multi-Shot Chance']],
  ['Headshot Damage', ['Headshot Damage']],
  ['Max Health', ['Max Health']],
  ['Shield Damage Reduction', []], // the Phalanx Shield's own
  ['Damage Reduction', ['Damage Reduction']],
  ['Armor', ['Armor']],
  ['Skill Intensity', ['Skill Intensity']],
  ['Skill Duration', ['Skill Duration']],
  ['Skill Radius', ['Skill Radius']],
  ['Skill Cooldown Recovery|Skill Cooldowns?', [COOLDOWN]],
  ['(?:Received|Incoming) Healing', ['Received Healing']],
  ['Damage to Elites', ['Damage to Elites']],
  ['Signature (?:Ability )?Charge Efficiency', ['Signature Ability Charge Efficiency']],
  ['All Weapon Damage', ['All Weapon Damage']],
  ['Weapon Damage', ['Weapon Damage']],
  ['Skill Damage', ['All Skill Damage']],
];
const nameRx = new RegExp(NAMES.map(([rx]) => `(\\b(?:${rx})\\b)`).join('|'), 'g');

type Found = { kind: 'gives' | 'scales' | 'lowers'; value: string; top: number; adds?: boolean; upTo?: boolean };
const PCT = '\\d+(?:\\.\\d+)?%';
const RANGE = '\\[(\\d+(?:\\.\\d+)?)%~(\\d+(?:\\.\\d+)?)%\\]';
const num = (s: string | number) => Math.round(parseFloat(String(s)) * 100) / 100;

/** What one sentence does with the attribute it names. `null`: it only names it. */
function place(attr: string, before: string, after: string, text: string): Found | null {
  let m: RegExpMatchArray | null;
  const sign = attr === COOLDOWN ? '-' : '+'; // a shorter cooldown is written with a minus, as on item cards
  // "Weapon Damage+[2%~4%]", "Weapon Damage +12%"
  if ((m = after.match(new RegExp(`^\\s*[+-]\\s*${RANGE}`)))) {
    return { kind: 'gives', value: `${sign}${num(m[1])} to ${sign === '-' ? '-' : ''}${num(m[2])}%`, top: num(m[2]) };
  }
  if ((m = after.match(new RegExp(`^\\s*[+-]\\s*(${PCT})`)))) return { kind: 'gives', value: `${sign}${num(m[1])}%`, top: num(m[1]) };
  // Names it as a moment, a target or the size of a hit, not as a bonus
  if (new RegExp(`(?:\\bAt|\\bTaking|\\bblocks?|\\bdealing(?: (?:an extra )?${PCT})?) $`, 'i').test(before)) return null;
  // "Extra Health equal to 20% Max Health", "restores 4% Max Health", "(based on Max Health)"
  if (new RegExp(`(?:equal to|restor(?:es?|ing)|consumes?) ${PCT} (?:of )?$`, 'i').test(before) || /\(based on $/.test(before)) return { kind: 'scales', value: '', top: 0 };
  // "Weapon Damage equal to 50% Skill Critical Damage, capped at 100% Weapon Damage"
  if (new RegExp(`capped at ${PCT} $`).test(before)) return null;
  if ((m = after.match(new RegExp(`^ equal to (${PCT}) ([A-Z][A-Za-z]*)`)))) {
    const cap = after.match(new RegExp(`capped at (${PCT})`));
    return cap ? { kind: 'gives', value: `${sign}${num(cap[1])}%`, top: num(cap[1]), upTo: true } : { kind: 'gives', value: `${num(m[1])}% of ${m[2]}`, top: 0 };
  }
  const rest = text.slice(text.indexOf(before) + before.length).split(/\.\s/)[0];
  // Cooldown sources multiply, so their stacks have no plain total
  const aStack = attr === COOLDOWN && /up to \d+ (?:stacks?|times)/.test(rest) ? ' a stack' : '';
  // "reduces Skill Cooldown by 1.5%", "reducing Skill Cooldowns of Skills deployed within 5 seconds by 2%"
  if (attr === COOLDOWN && /\breduc(?:es?|ing) (?:the )?$/.test(before) && (m = after.match(/ by (\d+(?:\.\d+)?)(%| seconds?)/))) {
    return { kind: 'gives', value: `-${num(m[1])}${m[2] === '%' ? '%' : ' s'}${aStack}`, top: m[2] === '%' ? num(m[1]) : 0 };
  }
  const grown = (value: string): Found => {
    const each = num(value);
    const limit = rest.match(/\(up to (\d+(?:\.\d+)?)%\)/);
    const [stacks, lasts, wait] = [rest.match(/up to (\d+) (?:stacks?|times)/), rest.match(/ for (\d+(?:\.\d+)?) seconds?/), text.match(/Talent Cooldown: (\d+(?:\.\d+)?)/)]
      .map((x) => (x ? Number(x[1]) : null));
    // One stack at a time, gone before the talent is ready again: it never reaches two
    const alone = lasts !== null && wait !== null && wait >= lasts && !/ for each /.test(rest);
    const times = (alone ? 1 : (stacks ?? 1)) * (/\bBonus is doubled\b/.test(text) ? 2 : 1);
    const all = aStack ? each : limit ? num(limit[1]) : num(each * times);
    const perEnemy = !limit && !stacks && / for (?:each|every)(?: 1)? enem(?:y|ies)\b/.test(rest) ? ' per enemy' : '';
    return { kind: 'gives', value: `${sign}${all}${/%/.test(value) ? '%' : ''}${perEnemy}${aStack}`, top: /%/.test(value) ? all : 0, upTo: all !== each };
  };
  // "increases Weapon Critical Hit Chance by 1.4%", "Critical Hit Chance will be increased by 10.2%"
  if ((m = after.match(new RegExp(`^ (?:will be increased )?by (${PCT})`)))) return grown(m[1]);
  // "+6% Weapon Damage", "+14.4% Rate of Fire, Damage Reduction, and Movement Speed", "granting 4.8% Damage Reduction"
  if ((m = before.match(/([+-]|\bgranting |\bIncreases |\band )(\d+(?:\.\d+)?%?) ((?:[A-Za-z-]+,? (?:and )?)*)$/))) {
    if (m[1] === '-') return /\bhits\b[^.]*\binflict -/i.test(before) ? null : { kind: 'lowers', value: `-${num(m[2])}%`, top: num(m[2]) };
    return { ...grown(m[2]), adds: /\badditional \+$/.test(before.slice(0, m.index! + 1)) };
  }
  throw new Error(`bonus-attribute-sources.ts: no rule for ${attr} in "${text}"`);
}

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** "7.20%" becomes "7.2%", "10 second(s)" becomes "10 seconds", "every 1 enemies who are" becomes "every enemy who is" */
const clean = (t: string) =>
  fixPlurals(t.replace(/\s+/g, ' ').trim().replace(/\d+\.\d+/g, (n) => String(Number(n))))
    .replace(/Charge\(s\)/g, 'Charges')
    .replace(/every 1 (\w+) who are/g, 'every $1 who is');

type Hit = { kind: Found['kind']; value: string; top: number; html: string };
/** Every attribute that one text gives, scales with or lowers */
function readText(raw: string): Map<string, Hit> {
  const out = new Map<string, Hit>();
  const text = clean(raw);
  const hits = [...text.matchAll(nameRx)].map((m) => ({ at: m.index!, hit: m[0], attrs: NAMES[m.slice(1).findIndex((g) => g !== undefined)][1] }));
  for (const attr of new Set(hits.flatMap((h) => h.attrs))) {
    const found: Found[] = [];
    let html = '';
    let end = 0;
    for (const { at, hit } of hits.filter((h) => h.attrs.includes(attr))) {
      const start = Math.max(0, ...[...text.slice(0, at).matchAll(/\.\s+(?=[A-Z])/g)].map((m) => m.index! + m[0].length));
      const stop = text.slice(at).search(/\.\s+[A-Z]/);
      const f = place(attr, text.slice(start, at), text.slice(at + hit.length, stop < 0 ? undefined : at + stop), text);
      if (f) found.push(f);
      html += `${esc(text.slice(end, at))}<strong>${esc(hit)}</strong>`;
      end = at + hit.length;
    }
    if (!found.length) continue;
    html += esc(text.slice(end));
    const gives = found.filter((f) => f.kind === 'gives');
    if (!gives.length) {
      out.set(attr, { kind: found[0].kind, value: found[0].value, top: found[0].top, html });
      continue;
    }
    // Several thresholds: the highest one. "An additional +15%": on top of the first.
    const best = gives.reduce((a, b) => (b.top > a.top ? b : a));
    const extra = gives.filter((f) => f.adds).reduce((n, f) => n + f.top, 0);
    const top = num(best.top + extra);
    out.set(attr, { kind: 'gives', value: `${best.upTo || gives.length > 1 ? 'up to ' : ''}${extra ? `+${top}%` : best.value}`, top, html });
  }
  return out;
}

const ROWS = {
  sets: 'Gear sets',
  main: 'OS Protocols, level 1 to 50',
  protocol: 'OS Protocol talents, no upgrades',
  weapon: 'Weapon talents',
  exotic: 'Exotic weapons',
  body: 'Body armor talents',
  backpack: 'Backpack talents',
  combo2: 'Skill mod combos, 2 pieces',
  combo3: 'Skill mod combos, 3 pieces, lowest tier',
};
type RowKey = keyof typeof ROWS;
type Store = { gives: Partial<Record<RowKey, Row>>; scales: Effect[]; lowers: Effect[] };
const bank = new Map<string, Store>();
const storeOf = (attr: string) => bank.get(attr) ?? bank.set(attr, { gives: {}, scales: [], lowers: [] }).get(attr)!;
const rowOf = (attr: string, key: RowKey) => (storeOf(attr).gives[key] ??= { always: [], inFight: [] });
function always(attr: string, key: RowKey, value: string, item: Item) {
  const list = rowOf(attr, key).always;
  const same = list.find((a) => a.value === value);
  if (same) same.from.push(item);
  else list.push({ value, from: [item] });
}

// "Grants +9% Engineering and +4.8% Skill Duration.": no moment, no target, always on. Names are in title case.
const NAME = '[A-Z][A-Za-z-]*(?: [A-Z][A-Za-z-]*)*';
const PLAIN = new RegExp(`^Grants \\+[\\d.]+% ${NAME}(?: and \\+[\\d.]+% ${NAME})*\\.$`);

function read(key: RowKey, item: Item, kind: string, raw: string | null | undefined, rank2?: { name: string; raw: string }) {
  if (!raw) return;
  const plain = key === 'sets' || key === 'combo2' || PLAIN.test(clean(raw));
  const better = rank2 ? readText(rank2.raw) : null;
  for (const [attr, hit] of readText(raw)) {
    if (hit.kind !== 'gives') {
      storeOf(attr)[hit.kind].push({ ...item, tag: kind, value: hit.value, top: hit.top, html: hit.html });
      continue;
    }
    const second = better?.get(attr);
    if (plain) {
      always(attr, key, hit.value, item);
      if (second) always(attr, key, second.value, { ...item, name: rank2!.name });
    } else {
      const more = second && second.value !== hit.value ? ` ${esc(rank2!.name)}: ${second.value}.` : '';
      rowOf(attr, key).inFight.push({ ...item, value: hit.value, top: hit.top, html: hit.html + more });
    }
  }
}

for (const s of gearSets) {
  const href = `/database/gear-set-effects/${toSlug(s.name)}/`;
  for (const [n, text] of [[2, s.bonus2], [3, s.bonus3], [4, s.bonus4]] as const) read('sets', { name: s.name, href, tag: `${n} pieces` }, 'gear set', text);
}
for (const p of osProtocols) {
  const item = { name: p.name, href: osProtocolHref(toSlug(p.name)), tag: '' };
  // Level 50 doubles the main stat (how levels work: /database/os-protocols/)
  for (const [attr, { top }] of readText(`${p.mainStat} ${p.mainValue}`)) always(attr, 'main', `+${top} to ${num(top * 2)}%`, item);
  read('protocol', item, 'OS Protocol', p.talentDescription);
}
// The flat damage number on each protocol: the data has level 1, the level 50 numbers are from creators' own protocols (/database/os-protocols/)
const FLAT_50: Record<string, number> = { 'High-End': 358, Superior: 286, Specialized: 215 };
for (const [stat, attr] of [['All Weapon Damage', 'All Weapon Damage'], ['Skill Damage', 'All Skill Damage']]) {
  for (const rarity of ['High-End', 'Superior', 'Specialized', 'Standard']) {
    const flat = new Set(osProtocols.filter((p) => p.rarity === rarity).flatMap((p) => ([[p.attr1, p.val1], [p.attr2, p.val2], [p.attr3, p.val3]] as const).filter(([a]) => a === stat).map(([, v]) => v)));
    if (flat.size > 1) throw new Error(`bonus-attribute-sources.ts: ${rarity} protocols have ${flat.size} values of ${stat}`);
    for (const v of flat) always(attr, 'main', FLAT_50[rarity] ? `${v} to ${FLAT_50[rarity]}` : v, { name: FLAT_50[rarity] ? rarity : `${rarity}, at level 1`, href: '', tag: '' });
  }
}
// Two exotics' own talents are in the weapon talent list too: their line stands under the exotic
const exoticTalents = new Set(exoticWeapons.map((w) => w.talentName));
for (const t of weaponTalents.filter((w) => !exoticTalents.has(w.name))) {
  const rank2 = 'upgradedDescription' in t && t.upgradedDescription ? { name: t.upgradedName!, raw: t.upgradedDescription } : undefined;
  read('weapon', { name: t.name, href: weaponTalentHref(toSlug(t.name)), tag: '' }, 'weapon talent', t.description, rank2);
}
for (const w of exoticWeapons) read('exotic', { name: w.name, href: `/database/exotic-weapons/${toSlug(w.name)}/`, tag: w.talentName }, 'exotic weapon', w.talentDescription);
for (const t of bodyArmorTalents) read('body', { name: t.name, href: `/database/body-armor-talents/#${toSlug(t.name)}`, tag: '' }, 'body armor talent', t.description);
for (const t of backpackTalents) read('backpack', { name: t.name, href: `/database/backpack-talents/#${toSlug(t.name)}`, tag: '' }, 'backpack talent', t.description);
for (const c of skillModCombos) {
  const item = { name: c.name, href: skillModHref(toSlug(c.name)), tag: c.specialization };
  read('combo2', item, `${c.specialization} combo`, c.bonus2);
  read('combo3', item, `${c.specialization} combo`, c.bonus3);
}

const byTop = (a: Effect, b: Effect) => b.top - a.top || a.name.localeCompare(b.name);
const size = (value: string) => Math.max(0, ...(value.match(/\d+(?:\.\d+)?/g) ?? []).map(Number));
const link = (i: Item) => (i.href ? `<a href="${i.href}">${esc(i.name)}</a>` : esc(i.name));
/** One line of a panel: the value, then where it comes from */
export const line = (value: string, html: string) => `<p>${value ? `<b>${value}</b> ` : ''}<span>${html}</span></p>`;
const effect = (e: Effect) => line(e.value, `${link(e)}${e.tag ? ` (${e.tag})` : ''}: ${e.html}`);
/** The first four, the rest folded; five fit without a fold */
const effects = (list: Effect[]) => {
  const all = [...list].sort(byTop).map(effect);
  return all.length <= 5 ? all.join('') : `${all.slice(0, 4).join('')}<details><summary>${all.length - 4} more</summary>${all.slice(4).join('')}</details>`;
};
/** "Bulwark: A, B. Vanguard: C." for combos, "A (4 pieces), B" for the rest */
function givers(key: RowKey, from: Item[]) {
  if (key !== 'combo2') return from.map((i) => link(i) + (i.tag ? ` (${i.tag})` : '')).join(', ');
  return [...new Set(from.map((i) => i.tag))].map((c) => `${c}: ${from.filter((i) => i.tag === c).map(link).join(', ')}`).join('. ');
}

/** The rows of one attribute, ready to print */
export function sourceRows(attr: string): SourceRow[] {
  const store = bank.get(attr);
  if (!store) return [];
  const rows: SourceRow[] = [];
  for (const key of Object.keys(ROWS) as RowKey[]) {
    const row = store.gives[key];
    if (!row) continue;
    const fixed = [...row.always].sort((a, b) => size(b.value) - size(a.value)).map((a) => line(a.value, givers(key, a.from)));
    rows.push({ label: ROWS[key], html: fixed.join('') + effects(row.inFight) });
  }
  if (store.scales.length) rows.push({ label: 'Effects that scale with it', html: effects(store.scales) });
  if (store.lowers.length) rows.push({ label: 'Lowers it', html: effects(store.lowers) });
  return rows;
}
