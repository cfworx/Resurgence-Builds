// Shared indexability logic for thin database item pages.
// Used by BOTH the Astro item templates (noindex meta tag) and astro.config.mjs
// (sitemap filter), so the sitemap can never disagree with the robots meta.
// Plain .mjs + fs so it loads identically under Vite and under Node config load.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const candidateDataDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'data');
const dataDir = fs.existsSync(path.join(candidateDataDir, 'weapon-talents.json'))
  ? candidateDataDir
  : path.resolve(process.cwd(), 'src', 'data');
const readJson = (file) => JSON.parse(fs.readFileSync(path.join(dataDir, file), 'utf-8'));

/** Indexable topic tags (must match src/data/tag-intros.json). */
export const INDEXED_TAGS = new Set(Object.keys(readJson('tag-intros.json')));

export function isTagIndexable(tag) {
  return INDEXED_TAGS.has(String(tag).toLowerCase().replace(/\s+/g, '-'));
}

/** An item page is thin (→ noindex, out of sitemap) below this unique word count. */
export const THIN_WORD_THRESHOLD = 150;

export const toSlug = (name) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/** Count words across any mix of strings / arrays / note objects, ignoring empties. */
export function uniqueWordCount(...parts) {
  let text = '';
  const push = (p) => {
    if (!p) return;
    if (typeof p === 'string') text += ' ' + p;
    else if (Array.isArray(p)) p.forEach(push);
    else if (typeof p === 'object') Object.values(p).forEach(push);
  };
  parts.forEach(push);
  return text.split(/\s+/).filter(Boolean).length;
}

/** Unique (non-boilerplate) text for a weapon talent page. */
// sources: the talent's Source list from src/data/weapon-talent-sources.json (the weapons that can roll
// it, recorded in game), which is unique to its page too. Callers pass it in, so this file reads no
// files when Vite bundles it into a page.
function weaponTalentUnique(talent, notes, sources) {
  return [talent.name, talent.description, talent.upgradedName, talent.upgradedDescription, notes?.usageNotes, notes?.metaBuilds?.map(b => b.title), notes?.patchHistory?.map(p => p.note), sources?.weapons?.map((w) => `${w.name} ${w.class} ${w.tier}`)];
}

/** Unique (non-boilerplate) text for a skill mod combo page. */
function skillModUnique(mod, notes) {
  return [mod.name, mod.bonus2, mod.bonus3, notes?.usageNotes, notes?.metaBuilds?.map(b => b.title), notes?.patchHistory?.map(p => p.note)];
}

export function isWeaponTalentIndexable(talent, notes, sources) {
  return uniqueWordCount(...weaponTalentUnique(talent, notes, sources)) >= THIN_WORD_THRESHOLD;
}

export function isSkillModIndexable(mod, notes) {
  return uniqueWordCount(...skillModUnique(mod, notes)) >= THIN_WORD_THRESHOLD;
}

/**
 * High-End, Superior, and build-featured Specialized OS Protocols (Brains Over Brawn)
 * remain indexable; the 25 low-tier Standard/Specialized shells stay live with noindex
 * because template text makes up ~75% of their main content (ST-A5).
 */
export function isOsProtocolIndexable(protocol) {
  if (!protocol) return false;
  return (
    protocol.rarity === 'High-End' ||
    protocol.rarity === 'Superior' ||
    protocol.name === 'Brains Over Brawn'
  );
}

/**
 * Full set of database item pathnames that must be EXCLUDED from the sitemap
 * (they carry a noindex meta tag). Pathnames include trailing slash.
 */
export function getNoindexedDatabasePaths() {
  const weaponTalents = readJson('weapon-talents.json');
  const wtNotes = readJson('weapon-talent-notes.json');
  const skillMods = readJson('skill-mod-combos.json');
  const smcNotes = readJson('skill-mod-combo-notes.json');
  const osProtocols = readJson('os-protocols.json');

  const talentSources = readJson('weapon-talent-sources.json').talents;
  const paths = [];
  for (const t of weaponTalents) {
    if (!isWeaponTalentIndexable(t, wtNotes[toSlug(t.name)], talentSources[toSlug(t.name)])) {
      paths.push(`/database/weapon-talents/${toSlug(t.name)}/`);
    }
  }
  for (const m of skillMods) {
    if (!isSkillModIndexable(m, smcNotes[toSlug(m.name)])) {
      paths.push(`/database/skill-mod-combos/${toSlug(m.name)}/`);
    }
  }
  for (const p of osProtocols) {
    if (!isOsProtocolIndexable(p)) {
      paths.push(`/database/os-protocols/${toSlug(p.name)}/`);
    }
  }
  return new Set(paths);
}

let _cachedNoindexSet = null;
function noindexSet() {
  if (!_cachedNoindexSet) _cachedNoindexSet = getNoindexedDatabasePaths();
  return _cachedNoindexSet;
}

export function isWeaponTalentSlugIndexable(slug) {
  return !noindexSet().has(`/database/weapon-talents/${slug}/`);
}

export function isSkillModSlugIndexable(slug) {
  return !noindexSet().has(`/database/skill-mod-combos/${slug}/`);
}

export function isOsProtocolSlugIndexable(slug) {
  return !noindexSet().has(`/database/os-protocols/${slug}/`);
}

export function weaponTalentHref(slug) {
  return isWeaponTalentSlugIndexable(slug)
    ? `/database/weapon-talents/${slug}/`
    : `/database/weapon-talents/#${slug}`;
}

export function skillModHref(slug) {
  return isSkillModSlugIndexable(slug)
    ? `/database/skill-mod-combos/${slug}/`
    : `/database/skill-mod-combos/#${slug}`;
}

export function osProtocolHref(slug) {
  return isOsProtocolSlugIndexable(slug)
    ? `/database/os-protocols/${slug}/`
    : `/database/os-protocols/#${slug}`;
}
