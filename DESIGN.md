# Design system and mobile rules

The site's CSS follows one short set of tokens (in `src/styles/global.css`, `:root`). Use the token names in new
components instead of typed-in numbers, and run the design audit before shipping layout changes.

## Tokens

| Kind | Tokens | Values |
|---|---|---|
| Text sizes | `--step--2` / `--step--1` / `--step-0` / `--step-1` / `--step-2` / `--step-3` / `--step-4` / `--step-5` | 13 / 15 / 17 / 20 / 24 / 24-32 / 28-44 / 36-56px |
| What each size is for | | chips, tags, mono labels, fine print / meta, captions, card text, tables, menus / body, FAQ answers, bold card titles / h3, intros / h2 on phones / h2 / h1 / home hero |
| Older names | `--text-xs` ... `--text-5xl` | mapped onto the steps above; fine in old code, prefer `--step-*` in new code |
| Line heights | `--lh-tight` / `--lh-snug` / `--lh-small` / `--lh-body` | 1.15 headings / 1.3 bold titles / 1.45 small text / 1.6 body |
| Spacing | `--sp-1` ... `--sp-24` | 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96px |
| Corners | `--radius-xs` / `--radius-sm` / `--radius` / `--radius-lg` (`--border-radius` = 4px) | 4 tags, buttons, fields / 8 panels / 12 database cards / 16 sheets |
| Controls | `--control-sm` / `--control` / `--control-lg` | 36 (mouse only) / 44 / 48px tall |
| Layout | `--pad-card`, `--measure`, `--inset`, `--max-width` | card padding 16px (24px from 720px), 58ch line length, `--inset` = the card padding (text inside boxes, and the list indent), 72rem container |
| Colors | `--line-strong` | form field borders (3.5:1); `--border` is for decoration only |
| Tier colors | `--tier-s` ... `--tier-d`, `--tier-s-grad` ... `--tier-d-grad` | S orange, A blue, B green, C grey, D dark grey: solid for chips and vote bars, gradients for big tier labels (`src/styles/tier-votes.css`) |

Rules of thumb:
- Nothing under 13px. Must-read text (FAQ answers, callouts, the reasoning in a guide) is body size, 17px.
- Text never gets smaller on phones. The fluid steps (`--step-3`, `--step-4`, `--step-5`) do the scaling.
- Running text (`p`, list items, FAQ answers) is capped at `--measure`; tables, images and videos use the full column.
- Text inside a box (h2 bars, callouts, quotes, the first table column, contents, FAQ questions, the share box,
  cards and panels) starts `--inset` from the box's outer edge, borders included, and lists indent by the same
  amount, so all of it shares one edge: 16px on phones, 24px from 720px. A box with a 3px left border uses
  `padding-left: calc(var(--inset) - 3px)`; one with a 1px border, `calc(var(--inset) - 1px)`.
- Pages start and end one section padding from the header and from what follows `<main>`: the last block of an
  article has no bottom margin, and the footer ad's wrapper only takes up room once an ad is showing.
- Buttons: `min-height` sets the height (`.btn` is 48px). Filter chips are 44px (36px on database pages with a mouse,
  44px on touch). Tags are 32px; linked tags get an invisible 44px tap area on touch screens.
- Anything tapped often is at least 44x44px on touch screens. To grow a tap area without moving the layout:
  `padding-block: 10px; margin-block: -10px;`.
- Form fields: 16px text or larger (smaller makes iPhones zoom the page), 44px tall, a visible label (`sr-only` is
  fine), `--line-strong` border.
- Focus: the global 3px ring (`:focus-visible`). Don't remove outlines. Anything that fills a box with
  `overflow: hidden` (FAQ rows, whole-card links, the video button, the map) or sits in a scrolling list uses
  `outline-offset: -3px`, or the box cuts the ring off; controls in scrolling panels get `scroll-margin` too.
- The phone menu marks the rest of the page `inert` while it's open, so Tab can't wander behind it.
- The header is sticky: `html { scroll-padding-top }` keeps focused things and `#anchors` clear of it. Don't add
  `scroll-margin-top` on top of that (they add up).
- Cards that are links use one stretched link (`.card__link::after`). Any other link inside the card needs
  `position: relative; z-index: 2` or it can't be clicked.
- Grids: `minmax(0, 1fr)` for flexible columns and `repeat(auto-fit, minmax(min(100%, Xrem), 1fr))` for card grids,
  so a wide child can't push the page sideways. Long words and codes: `overflow-wrap: anywhere`.
- Images: always `width` and `height` attributes. `loading="lazy"` only below the first screen (cards take an
  `eager` prop for the first three on a listing). The home page is the exception since November 16, 2026: its
  first-screen picture is the banner (phones get `hero-banner-phone.webp` through `<picture>`), and its cards are all
  lazy, because on a phone they sit below the fold and were downloading before the banner. `scripts/design-audit.cjs`
  reports the top row of cards there as "lazy on first screen" at desktop width; that is expected.

## Breakpoints

Six, in `em`, each `min-width` paired with a `max-width` 0.01em smaller:

| Width | Query | Used for |
|---|---|---|
| 360px | `(max-width: 22.49em)` | narrowest phones (the Menu button drops its visible label) |
| 560px | `35em` / `34.99em` | small tweaks (social buttons in one row, form padding) |
| 720px | `45em` / `44.99em` | phone layout vs. wider: 2-column grids, 32px gutters, the map's sidebar |
| 960px | `60em` / `59.99em` | 3-column grids, the build loadout panel's weapons/skills columns and 3-wide gear grid |
| 1100px | `68.75em` / `68.74em` | 3-column database grids |
| 1152px | `72em` / `71.99em` | the one-row desktop menu (from here the logo is as far from the menu as the menu items are from each other); the sticky loadout summary beside build articles (narrower screens get the Loadout button) |

`map-engine.js` uses the same 44.99em query for its phone behaviour. The build planner (`public/css/builder-v4.css`)
is laid out like the game's loadout screen and uses the same breakpoints; from 72em (1152px) its summary column sits
beside the board. Gear sets there take the loadout panel's set colors. OS Protocol and Skill Mods are separate sections
there and in the build loadout panel (Cory, October 31). Gold is reserved for the planner's "Take your chances" slot
machine (the button, the reels and the payout card); it only ever fills slots with combinations the game allows, from
the same roll lists the pickers use. The planner page has no text block or FAQ under the tool (Cory's call).

## Checking a change

```bash
npm run build
npx http-server dist -p 4399 -s &
NODE_PATH=$(npm root -g) node scripts/design-audit.cjs --quick              # 390 and 1440px, about 10 minutes
NODE_PATH=$(npm root -g) node scripts/design-audit.cjs                      # every width from 320 to 1920px
NODE_PATH=$(npm root -g) node scripts/design-audit.cjs --pages home,map --verbose
```

The audit runs the checks from the responsive design guide (overflow with clipping switched off, text sizes, tap
targets and field text, line length, near-miss edges, focus hidden under the sticky header, contrast, floating
headings, breakpoints, the text-spacing test) plus header height, fine-print share, first-screen images and page start/end spacing, and
writes `design-audit.json` plus a summary. It needs Playwright with Chromium; it is not part of the site build.

Then look at the pages: phones at 390px and desktop at 1440px, with screenshots the size of the screen (full-page
screenshots in phone emulation are misleading).

## Design audit, November 9, 2026

- Post cards: the body fills the card and the tag row sits on its bottom edge, so tags line up across a row.
- Tag chips show through `tagLabel()` (`src/utils/tag-href.ts`): slug-style tags read with spaces
  ("tech-operator" shows as "Tech Operator" does), real hyphenated names keep their hyphen.
- Grey text uses the tokens (`--ink`, `--ink-muted`, `--ink-heading`), not look-alike hex values.
- Cards in one row are the same height (weapon cards included). No clamped "..." descriptions on hub cards.
- The database hub is two columns from tablet width up (ten cards, no stray last card).
- Running text inside wide panels is capped near 68ch.

## Fonts, filters and card text, November 10, 2026

- Two typefaces: DM Sans for all text (one variable file, `public/fonts/dm-sans-400-700.woff2`) and JetBrains Mono
  for labels. Inter is gone. The Build Planner keeps Rajdhani for its game-style numbers.
- One filter look everywhere, defined once in `global.css` (`.filter-btn`, `.ab-filter__btn`, `.tfilter`,
  `.ti-sort__btn`, `.ti-filter__btn`): square mono buttons, 44px tall. Set `--filter-color` on a button to
  tint its selected state. Don't restyle these in page styles (the home feed's phone row is the one exception, below).
- Builds page: one wrapped filter row. No separate "Class hubs" row; picking a class shows that class's
  guide link under the filters. Since November 26, 2026 the chips work in two groups (mode, class: one pick each, tap
  again to clear, All clears everything), and under them sit three selects (Role, Patch, Sort: newest or top rated by
  players, from the live votes) and a count. Cards say who made the build after the patch ("by GGReborn").
- Card descriptions use the body size (`--step-0`), not 15px.

## Database pages and ads, November 15, 2026

- A database entry page (one weapon, OS Protocol, weapon talent, gear set, skill mod or exotic) carries only
  what is specific to that item: its game data, its pictures, its roll or source list, its drop odds, our
  notes on it and the builds that use it. No paragraph that reads the same on every page with the name
  swapped, and no per-item FAQ written from a template (all 1,135 of those were removed; `DbFaq.astro` is gone).
- General answers (how to get a weapon, which attributes to roll, where OS Protocols come from) live once, in the
  FAQ of that section's index page. Index FAQs have the anchor `#faq`; entry pages link to it.
- An empty section isn't shown: no "no builds mention it yet" lines.
- Ads run on every page of ours that has content (owner's call, December 5, 2026): build posts, guides, news,
  database cards, the Build Planner, creator pages, translations and the info pages. They stay off only where
  Google's publisher policies rule ads out, since Mediavine serves Google ads: pages kept out of search (the
  404 among them), lists of links (tag archives, the HTML sitemap, the language hubs, which pass `noAds` to
  `BaseLayout`) and near-empty pages. Ads don't hurt Google rankings on their own; what Google punishes is ads
  that crowd out content or cover the screen, which Journey's own settings keep in check. Check 7 in
  `scripts/audit-indexation.mjs` (part of `npm run build`) fails the build when a noindexed page or a page under
  120 words loads the ad script.
- The Build Planner's pinned score bar and toast sit on `--ad-bottom`, above the ad banner.

## Ads: Journey by Mediavine, November 15, 2026

- The ads are Journey by Mediavine. One script (`JOURNEY_TAG` in `src/data/site-config.ts`, the tag from the Journey
  dashboard, byte for byte) goes in `<head>` from `BaseLayout`. Journey is exclusive: no AdSense or other ad
  network code on the site, and the build check fails if any comes back. The old `AdSenseUnit` slots are gone.
- Journey places the ads itself, from settings on its side that name our markup. Renaming these breaks ads:
  - in-content ads go inside `.build-article`: build posts, guides and their translations, news, patch notes, reviews,
    and since December 21, 2026 the class hubs and the Best OS Protocol guide;
  - the sidebar ads go at the end of `.build-main > .lom > .lom__card`, so `.lom__card` is a plain wrapper and
    the visible card is `.lom__panel`. The column is 300px, the width of that ad. Build posts have the loadout
    card there (`BuildLoadoutMini`); the other pages with `.build-article` have the Contents list (`ArticleRail`, added
    November 15, 2026, in the space that sat empty beside the 48rem article). Sidebar ads only show on screens
    1100px and wider, and our column starts at 72em. The build's ad check (check 7 in
    `scripts/audit-indexation.mjs`) fails when a page with `.build-article` has no side column, and when a page that
    reads like an article has no `.build-article`, has an ad switched off or has no ad script at all;
  - a banner fixed to the bottom of the screen (`#fixed_container_bottom > .adhesion_wrapper`, 90px on desktop
    and 50px on phones when we measured it live) and, at times, a small video player above it
    (`.universalPlayer__bottom`): bottom right on wide screens, bottom left and 300px wide on phones;
  - it reads `.site-footer` to know where the sidebar ad stops.
- Anything of ours pinned to the bottom of the screen has to clear the banner and the player. `BaseLayout`
  measures them into two CSS variables on `<html>`, `--ad-bottom` (banner height) and `--ad-video` (player
  height plus a gap, while it shows), both 0px without ads, and adds `html.ads-on`. Use them instead of fixed
  numbers: the vote toast, the phone menu's bottom padding, the map's Layers button and sheet, the side cards'
  height and `scroll-padding-bottom` all do. The Loadout button measures for itself (`place()` in
  `BuildLayout`): above the banner, bottom left on wide screens, above the player on phones.
- With a sidebar ad present, the loadout card stops following the reader (the ad does) and the Loadout button
  shows on wide screens too; the Contents list on guides and news becomes a box up to 32rem tall that scrolls
  inside itself. Without one (ad blockers) the card or list follows the reader. Live, Journey stacks
  300x600 ads down that column under the card, and on a build post it puts about six in-content ads on
  desktop and nine on a phone (a quarter or so of the article's height), after paragraphs, lists, the vote
  box, the comments and the FAQ. That density is Journey's setting, not ours.
- How the script picks in-content spots (read from its code, version 3.92.3, and the same in 3.103.6 on December 21,
  2026): it walks the direct children of
  `.build-article` and can only put an ad after a child that is `display: block` and not a heading, at least
  two text blocks after the last ad and below the first screen. It goes inside `ul` and `ol` lists (the ad
  lands at the end of a list item) but never inside a grid or flex box, so card grids stay whole. The class hubs
  put their build cards in rows of two, each row a plain block, so an ad can follow any row. Spacing is
  its own: about 900px of content between ads until it has viewability numbers for the site, then tighter
  (down to 615px) when ads are seen a lot and wider (1050px) when they are not. So an ad nobody scrolls to
  costs spots elsewhere: more ad boxes is not more money.
- Journey's rules (its support team, in its help center): in-content ads are for post pages with long-form content,
  every template should use the same class for its content, the home page gets the bottom banner and the video
  player only, and there is no manual placement. We follow that: the class goes on pages that read like
  articles, not on the home page, list pages or the database index.
- No ad script at all, on purpose: pages kept out of search, tag archives, the HTML sitemap and the language
  hubs (Google's rules, see above). Since December 5, 2026 the Build Planner and the short database cards carry
  ads too; the planner's score bar, toast and phone status bar sit on `--ad-bottom`, above the banner.
- The long database pages have in-article ads since December 22, 2026: every exotic, weapon, gear set and skill mod
  combo page, and ten lists (weapons, exotics, gear sets, gear pieces, OS Protocols, skill mod combos, weapon talents,
  backpack talents, body armor talents, drop rates). They are the exception to "not on list pages" above, because each
  is long and mostly text. The short pages stay without: one OS Protocol or weapon talent (around 230 and 300 words),
  the database home and bonus attributes.
  - `DbArticle.astro` is their frame: the article column, the Contents list and the sidebar ads. A list gets it when it
    passes `contents` to `DatabaseLayout`.
  - Cards sit in rows of two, each row an `<li>` of one `<ul class="db-rows">` (`src/utils/card-rows.ts`). The script
    goes into a long list and puts an ad at the end of an `<li>`, never between the cards of a grid. A filter moves the
    matching cards up into the first rows and hides the empty rows with their ads, so two ads never follow each other.
    Hiding cards one by one would leave stacks of ads.
  - Links to one card jump there instead of gliding: ads that load during the glide leave the reader short of the card.
  - The weapons list opens whole classes per tap on "Load More" and hands each new one to the script through
    `window.$adManagementConfig.web.insertContentAds`, which the script (3.103.6) exposes for new content. Journey doesn't
    document it. Without it those classes have no ads and nothing else changes.
- Journey's live settings (read from `scripts.scriptwrapper.com/tags/<site id>.json`, December 5, 2026):
  `content_selector` `.build-article`, `sidebar_btf_selector` `.build-main > .lom > .lom__card`, in-content
  density 20% of the article on desktop and 28% on phones, interstitials off on both. No leaderboard, sidebar_atf,
  comments or feed selector is set, so list pages (home, /builds/, /guides/, /news/, /database/) get only the
  banner and the video player. The script knows feed ads, but Journey's own list of placements has none (help center,
  read December 21, 2026): in-content, bottom banner, video player, sticky sidebar and recipe cards.
- One ad unit can be switched off on one page with `data-blocklist-<unit>="1"` on the settings element below
  (units: `adhesion-mobile`, `adhesion-desktop`, `content-mobile`, `content-desktop`, `sidebar-btf`,
  `universal-player-mobile`, `universal-player-desktop`).
- On the privacy page the script also appends Mediavine's privacy notice, to the `.entry-content` element. Keep that
  element. The page had every ad off (`adNotice`) until December 5, 2026; since then it carries ads like the other
  info pages (see "Database pages and ads").
- `/ads.txt` is a redirect (`public/_redirects`) to the file Journey hosts for this site; there is no
  `public/ads.txt`.
- The security header (`public/_headers`) allows scripts, frames and connections from any https address: the ad
  stack loads from dozens of companies. A policy that lists hosts blocks ads without saying so.
- To turn every ad off on one page that keeps the script, add
  `<div id="ad-management-config-settings" data-blocklist-all="1"></div>` (`noAds adNotice` on `BaseLayout` does it).

## Amazon affiliate links, November 15, 2026

- The tracking ID is `resurgencebuilds-20` (`AMAZON_TAG` in `src/data/site-config.ts`). Links are plain product
  links with `?tag=` on the end; `scripts/rehype-affiliate-links.mjs` marks them `rel="sponsored nofollow noopener"`.
- Amazon's sentence ("As an Amazon Associate I earn from qualifying purchases.") is in the footer of every page and,
  on a page with Amazon links, once before the first of them (CLAUDE.md). No prices, no shortened links.
- Check 8 in `scripts/audit-indexation.mjs` fails the build on an Amazon link with another ID, a shortened
  link, a missing sentence or a missing `rel="sponsored nofollow"`.
- First links: the controllers Ubisoft names, in the device, Steam and emulator guides.


## Reviews and gear pages (November 15, 2026)

- A review (`/reviews/<slug>/`) uses the guide frame (`GuideLayout` with `section` set to Reviews) and starts with the
  product box, `ProductBox.astro`: a line saying we own it, one or two sentences, the facts as a list, "Buy it if" and
  "Skip it if", then the paid-link note and the buttons. The Amazon button is the only filled one.
  No score shows unless the front matter has one (CLAUDE.md says when it may).
- Photos inside a post are figures with captions (`.shot` in global.css). Portrait pictures are narrower and centred
  (`.shot--tall`); two pictures written on neighboring lines sit side by side (`.shot-row`), which is how a front and a
  back cover are shown.
- The desktop menu has nine items since November 26, 2026: Home is in the phone menu only (the logo goes home), which
  made room for "Interactive Map" in full, the same name as in the phone menu. Guides is a dropdown (All Guides, Redeem
  Codes, Safe Codes and the most-read guides) and Database starts with Database Home. The gap is 20px and labels
  cannot wrap: measure at 1152px wide before adding or lengthening an item.
- The home page, top to bottom: hero (Browse Builds, Build Planner, Interactive Map), the Live now strip, six tool
  links (Build Tier List, Class Tier List, Redeem Codes, Safe Codes, Database, Drop Rates: two to a row on phones, three
  from 560px), the Latest feed, the Gear and Book Reviews row, the FAQ and the footer. The Quick Links block above the
  footer (`RelatedHub`) is left off the home page, since the tool grid already carries those links. That layout is the
  owner's, December 12, 2026: it took the phone page from 12 screens to about 5. The feed carries the newest 36 posts
  plus the newest 9 of each filter, with links to every section for older posts (it used to carry all of them: 113
  cards and 305 KB of HTML).
- Home cards have no tag chips (tags stay on the posts) and at most two lines of description. On phones the feed shows
  6 posts a page: the first is a full card and the other five are rows with a thumbnail on the left and the badge, date
  and title on the right (`is-lead`, moved by the page script as filters and pages change); wider screens keep the
  3-column grid, 9 a page. On phones the filter row is one sideways-scrolling row of pills, the one exception to the
  filter rule above: 36px to look at, 44px to tap.
- The home page keeps reviews out of the Latest feed and shows three of them in their own row below it (thumbnail rows
  on phones), with links to the controller guide, the gift guide and the books-in-order guide.
