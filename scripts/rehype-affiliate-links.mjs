import { visit } from 'unist-util-visit';

/**
 * Marks Amazon affiliate links in markdown the way Google and the FTC expect (rel, set in astro.config.mjs),
 * opening in a new tab. A link counts as an affiliate link when it goes to amazon.com and carries a tag=
 * parameter. Write them as https://www.amazon.com/dp/<ASIN>?tag=<AMAZON_TAG from src/data/site-config.ts>.
 * Runs after rehype-external-links (which gives every external link "noopener noreferrer").
 * The paragraph with the Associates sentence gets data-disclosure, which the site rulebook's check looks for ahead
 * of the first store link (rule AF3).
 * The build's audit checks the tag is ours and that the Associates sentence is on the page.
 */
// Both settings come in as options because Astro keeps rendered posts between builds and only starts over when the config
// changes: a value typed in here would leave every post it already has with the old one, on Cloudflare too.
const textOf = (node) => node.value ?? (node.children ?? []).map(textOf).join('');

export default function rehypeAffiliateLinks({ rel, disclosure }) {
  return (tree) => {
    visit(tree, 'element', (node) => {
      if (node.tagName === 'p' && textOf(node).includes(disclosure)) node.properties = { ...node.properties, 'data-disclosure': '' };
      if (node.tagName !== 'a') return;
      const href = node.properties?.href;
      if (typeof href !== 'string') return;
      let url;
      try { url = new URL(href); } catch { return; }
      if (!/(^|\.)amazon\.com$/i.test(url.hostname) || !url.searchParams.get('tag')) return;
      node.properties.rel = [...rel];
      node.properties.target = '_blank';
    });
  };
}
