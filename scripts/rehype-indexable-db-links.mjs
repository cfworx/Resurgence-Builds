import { visit } from 'unist-util-visit';
import { getNoindexedDatabasePaths } from '../src/utils/indexability.mjs';

const DB_ITEM_RE = /^\/database\/(weapon-talents|skill-mod-combos|os-protocols)\/([^/?#]+)\/?$/;
const RAW_HREF_RE = /href=(["'])\/database\/(weapon-talents|skill-mod-combos|os-protocols)\/([^/?#"']+)\/?\1/g;

/**
 * Rewrites markdown links (and inline raw HTML links inside markdown, such as .bsheet cards)
 * that point to noindexed database item pages into anchor links on their indexable parent
 * database hub (/database/<hub>/#<slug>), preventing internal links from sending crawlers
 * to noindex shells (TE-23). When an item gains editorial notes and becomes indexable,
 * links resolve to the detail page automatically on the next build.
 */
export default function rehypeIndexableDbLinks() {
  const noindexed = getNoindexedDatabasePaths();
  return (tree) => {
    visit(tree, (node) => {
      if (node.type === 'element' && node.tagName === 'a' && node.properties?.href) {
        const href = String(node.properties.href);
        const match = href.match(DB_ITEM_RE);
        if (!match) return;
        const normalized = `/database/${match[1]}/${match[2]}/`;
        if (noindexed.has(normalized)) {
          node.properties.href = `/database/${match[1]}/#${match[2]}`;
        }
      } else if (node.type === 'raw' && typeof node.value === 'string' && node.value.includes('/database/')) {
        node.value = node.value.replace(RAW_HREF_RE, (full, q, hub, slug) => {
          const normalized = `/database/${hub}/${slug}/`;
          return noindexed.has(normalized) ? `href=${q}/database/${hub}/#${slug}${q}` : full;
        });
      }
    });
  };
}
