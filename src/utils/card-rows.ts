// Long lists of cards on the database pages are rows of two cards: every row is one <li> of a <ul class="db-rows">.
// The ad script puts ads at the end of an <li> in a long list, and never between the cards of a grid (DESIGN.md, "Ads"),
// so one big grid of cards gets no ads at all.
const PER_ROW = 2;

export const inRows = <T>(cards: T[]): T[][] =>
  Array.from({ length: Math.ceil(cards.length / PER_ROW) }, (_, i) => cards.slice(i * PER_ROW, (i + 1) * PER_ROW));

// The rest runs in the browser.

/** Shows the cards that match, in full rows from the top. The rows left over are hidden with the ads in them, so a short
 *  result never ends in one ad after another. Returns how many cards match. */
export function showCards(list: HTMLElement, cards: HTMLElement[], matches: (card: HTMLElement) => boolean): number {
  const rows = Array.from(list.children) as HTMLElement[];
  const shown = cards.filter(matches);
  const hidden = cards.filter((card) => !shown.includes(card));
  [...shown, ...hidden].forEach((card, i) => {
    card.hidden = i >= shown.length;
    rows[Math.floor(i / PER_ROW)].firstElementChild!.append(card);
  });
  rows.forEach((row, i) => { row.hidden = i * PER_ROW >= shown.length; });
  return shown.length;
}

/** A link to something the filter hides (the Contents list, a link from another card) clears the filter, then goes there. */
export function clearFilterForLinks(clear: () => void) {
  window.addEventListener('hashchange', () => {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!target || target.offsetParent) return;
    clear();
    target.scrollIntoView();
  });
}

/** Ads for lists that start out hidden. The ad script goes over the page once and skips what isn't showing. Call the
 *  function this returns after showing or hiding lists: it hands the ad script each list the first time it shows after
 *  that, through the script's own function for new content. Without the ad script nothing happens. */
export function adsForLaterLists(lists: HTMLElement[]): () => void {
  const article = lists[0]?.closest('.build-article');
  const done = new Set<HTMLElement>();
  const showing = () => lists.filter((list) => !list.hidden && !done.has(list));
  const adsPlaced = () => article?.getAttribute('data-content-ads-inserted') === 'true';
  if (article) {
    new MutationObserver(() => { if (adsPlaced()) showing().forEach((list) => done.add(list)); })
      .observe(article, { attributes: true, attributeFilter: ['data-content-ads-inserted'] });
  }
  return () => {
    if (!adsPlaced()) return;
    for (const list of showing()) {
      done.add(list);
      try { (window as any).$adManagementConfig?.web?.insertContentAds?.(list); } catch { /* the page works without it */ }
    }
  };
}
