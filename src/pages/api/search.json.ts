// The site search's index: everything SearchModal.astro can find. The browser loads it the first time a reader opens the
// search box, and robots.txt keeps crawlers out of /api/, so nothing here changes what Google sees. Pages kept out of
// Google (the thin OS Protocols, say) belong in here all the same: they are live pages a reader may be looking for.
//
// Titles, descriptions and labels are the ones the site already uses (front matter, game text, the menu). Posts and
// database entries get in by themselves; a new kind of page has to be added below, and check 10 in
// scripts/audit-indexation.mjs fails the build when one is missing.
import { getCollection } from 'astro:content';
import { navItems } from '../../data/nav';
import { toSlug } from '../../utils/indexability.mjs';
import { fixPlurals } from '../../utils/seo';
import { gearPieces, pieceSets } from '../../utils/rolls';
import standardWeapons from '../../data/standard-weapons.json';
import exoticWeapons from '../../data/exotic-weapons.json';
import weaponTalents from '../../data/weapon-talents.json';
import osProtocols from '../../data/os-protocols.json';
import skillMods from '../../data/skill-mod-combos.json';
import gearSets from '../../data/gear-set-effects.json';
import bodyArmorTalents from '../../data/body-armor-talents.json';
import backpackTalents from '../../data/backpack-talents.json';

interface SearchEntry {
  title: string;
  url: string;
  /** The chip beside the title. Empty for pages that stand on their own in the menu. */
  type: string;
  description: string;
  tags: string[];
  /** Everything else worth matching on; not shown. */
  content: string;
}

export async function GET() {
  const allBuilds = await getCollection('builds');
  const allGuides = await getCollection('guides');
  const allNews = await getCollection('news');
  const allPatchNotes = await getCollection('patchNotes');
  const allReviews = await getCollection('reviews');

  const searchIndex: SearchEntry[] = [];
  const join = (...parts: unknown[]) => parts.flat().filter(Boolean).join(' ');

  // Class hubs, one for every specialization that has a build
  [...new Set(allBuilds.map((post) => post.data.specialization))].sort().forEach((name) => {
    searchIndex.push({
      title: `Best ${name} Builds`,
      url: `/class/${toSlug(name)}/`,
      type: 'Class Hub',
      description: '',
      tags: [name],
      content: `Best ${name} Builds`,
    });
  });

  // Every page in the menu (tools, tier lists, database sections). The ones that are posts come in below instead.
  const postUrls = new Set([
    ...allGuides.map((post) => `/guides/${post.id}/`),
    ...allNews.map((post) => `/news/${post.id}/`),
  ]);
  navItems.flatMap((item) => item.children ? item.children.map((child) => ({ ...child, parent: item.label })) : [{ ...item, parent: '' }])
    .filter((page) => page.href !== '/' && !postUrls.has(page.href))
    .forEach((page) => {
      searchIndex.push({
        title: page.label,
        url: page.href,
        type: page.parent,
        description: '',
        tags: [],
        content: join(page.label, page.parent),
      });
    });

  // Pages of their own that are neither posts nor in the menu, under the heading each one carries
  [
    { title: 'Best OS Protocol Per Class', url: '/guides/best-os-protocol/', type: 'Guide' },
    { title: 'Gear Pieces', url: '/database/gear/', type: 'Database' },
  ].forEach((page) => {
    searchIndex.push({ ...page, description: '', tags: [], content: join(page.title, page.type) });
  });

  // Map Builds
  allBuilds.forEach(post => {
    searchIndex.push({
      title: post.data.title,
      url: `/builds/${post.id}/`,
      type: 'Build',
      description: post.data.description,
      tags: post.data.tags || [],
      content: `${post.data.title} ${post.data.description} ${post.data.specialization} ${post.data.playstyle}`
    });
  });

  // Map Guides
  allGuides.forEach(post => {
    searchIndex.push({
      title: post.data.title,
      url: `/guides/${post.id}/`,
      type: 'Guide',
      description: post.data.description,
      tags: post.data.tags || [],
      content: `${post.data.title} ${post.data.description} ${post.data.category}`
    });
  });

  // Map News
  allNews.forEach(post => {
    searchIndex.push({
      title: post.data.title,
      url: `/news/${post.id}/`,
      type: 'News',
      description: post.data.description,
      tags: post.data.tags || [],
      content: `${post.data.title} ${post.data.description}`
    });
  });

  // Map Patch Notes
  allPatchNotes.forEach(post => {
    searchIndex.push({
      title: post.data.title,
      url: `/patch-notes/${post.id}/`,
      type: 'Patch Notes',
      description: post.data.summary,
      tags: [],
      content: `${post.data.title} ${post.data.summary} ${post.data.version}`
    });
  });

  // Reviews
  allReviews.forEach((post) => {
    searchIndex.push({
      title: post.data.title,
      url: `/reviews/${post.id}/`,
      type: 'Reviews',
      description: post.data.description,
      tags: [post.data.kind],
      content: join(post.data.title, post.data.description, post.data.product.name),
    });
  });

  // Database entries. `facts` are data values the entry's own page shows.
  const addEntry = (section: string, type: string, name: string, description: string, facts: unknown[] = [], url = `/database/${section}/${toSlug(name)}/`) => {
    searchIndex.push({
      title: name,
      url,
      type,
      description,
      tags: facts.flat().filter(Boolean).map(String),
      content: join(name, type, description),
    });
  };

  // The same exotics that have a page (exotic-weapons/[slug].astro)
  (exoticWeapons as any[]).filter((w) => w.statsVerified !== false).forEach((w) =>
    addEntry('exotic-weapons', 'Exotic Weapon', w.name, `${w.talentName}: ${w.talentDescription}`, [w.type, w.talentName]));

  (standardWeapons as any[]).forEach((w) =>
    addEntry('weapons', 'Weapons', w.name,
      [w.type, w.armoryTier && `Tier ${w.armoryTier.slice(1)}`, w.dmgType].filter(Boolean).join(' · '), [w.type]));

  (gearSets as any[]).forEach((s) =>
    addEntry('gear-set-effects', 'Gear Set', s.name, [s.bonus2, s.bonus3, s.bonus4].filter(Boolean).join(' · ')));

  (weaponTalents as any[]).forEach((t) => addEntry('weapon-talents', 'Weapon Talent', t.name, t.description));

  // Every gear piece has its card on one page, with an anchor
  gearPieces().forEach((p) =>
    addEntry('gear', 'Gear Pieces', p.name,
      [p.slot, `Tier ${p.tier.slice(1)}`, pieceSets(p.slug).map((x) => x.name).join(', ')].filter(Boolean).join(' · '), [p.slot], `/database/gear/#${p.slug}`));

  // Body armor and backpack talents share one page each, with an anchor per talent (TalentIndex.astro)
  (bodyArmorTalents as any[]).forEach((t) =>
    addEntry('body-armor-talents', 'Body Armor Talents', t.name, t.description, [], `/database/body-armor-talents/#${toSlug(t.name)}`));
  (backpackTalents as any[]).forEach((t) =>
    addEntry('backpack-talents', 'Backpack Talents', t.name, t.description, [], `/database/backpack-talents/#${toSlug(t.name)}`));

  (osProtocols as any[]).forEach((p) =>
    addEntry('os-protocols', 'OS Protocol', p.name, p.talentDescription, [p.rarity, p.specialization]));

  (skillMods as any[]).forEach((m) =>
    addEntry('skill-mod-combos', 'Skill Mod', m.name, fixPlurals(m.bonus3) || fixPlurals(m.bonus2), [m.specialization, m.skill]));

  return new Response(JSON.stringify(searchIndex), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=3600',
      'X-Content-Type-Options': 'nosniff',
    }
  });
}
