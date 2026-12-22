// Where a tag chip should link.
// Most tags have a /tag/<slug>/ archive. Some archives were retired and now 301
// elsewhere (see public/_redirects and the redirects in astro.config.mjs), so chips for
// those tags link straight to the destination instead of through a redirect.

import { isTagIndexable } from './indexability.mjs';

export const RETIRED_TAG_DESTINATIONS: Record<string, string> = {
  general: '/guides/',
  'v1.1.1': '/patch-notes/',
  'v1.1.2': '/patch-notes/',
  'v1.1.2.2': '/patch-notes/',
  'v1.2.0': '/patch-notes/',
  'v1.2.1': '/patch-notes/',
  // Archives of something that has its own page. They competed with it in Google, so they left the index on December 18,
  // 2026 while still getting searches; the redirect hands those visitors, and the archive's ranking, to the real page.
  'demolitionist': '/class/demolitionist/',
  'vanguard': '/class/vanguard/',
  'bulwark': '/class/bulwark/',
  'field-medic': '/class/field-medic/',
  'tech-operator': '/class/tech-operator/',
  'lady-death': '/database/exotic-weapons/lady-death/',
  'warlord': '/database/exotic-weapons/warlord/',
  'strawberry-milkshake': '/database/exotic-weapons/strawberry-milkshake/',
  'fire-cycle': '/database/gear-set-effects/fire-cycle/',
  'jackpot': '/database/gear-set-effects/jackpot/',
  'pressing-matter': '/database/os-protocols/pressing-matter/',
  'toymaker': '/database/body-armor-talents/#toymaker',
  'os-protocol': '/database/os-protocols/',
};

export function tagSlug(tag: string): string {
  return tag.toLowerCase().replace(/\s+/g, '-');
}

export function tagHref(tag: string): string {
  const slug = tagSlug(tag);
  return RETIRED_TAG_DESTINATIONS[slug] ?? `/tag/${slug}/`;
}

/** Returns a link href only for indexable topic tags or retired tag destinations; null for noindex tag shells. */
export function tagLinkHref(tag: string): string | null {
  const slug = tagSlug(tag);
  if (RETIRED_TAG_DESTINATIONS[slug]) return RETIRED_TAG_DESTINATIONS[slug];
  return isTagIndexable(slug) ? `/tag/${slug}/` : null;
}

// What a tag chip shows. Older posts carry slug-style tags ("tech-operator", "build-guide") next to
// plainly written ones ("Tech Operator"), so the same word showed up two ways on one page. Slug-style
// tags read with spaces; real hyphenated words and names ("Multi-Shot", "off-meta") keep their hyphen.
const HYPHENATED_TAGS = new Set(['off-meta', 'cross-play', 'cross-save', 'cross-progression', 'free-to-play']);

export function tagLabel(tag: string): string {
  if (tag !== tag.toLowerCase() || /\s/.test(tag) || HYPHENATED_TAGS.has(tag)) return tag;
  return tag.replace(/-/g, ' ');
}
