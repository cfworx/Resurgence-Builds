# Working on Resurgence Builds

Read AUTOMATION.md (daily runs), WORKFLOW.md (posting checklist), DESIGN.md (layout rules), COMMENTS.md (the
comment system and its moderation), VOTES.md (the player-ranked tier lists) and TRANSLATIONS.md (guides in other
languages) as well. The rules below come straight
from the owner (Cory) and override anything older in those files.

## Accuracy

- The site's reputation is accuracy. Every game fact traces to the game itself (our screen recordings), an official
  Ubisoft source, or a clearly attributed and hedged creator claim. Never mix in mechanics, numbers or names from The
  Division 1 or 2.
- Never tell readers a piece of gear or a weapon can roll something it can't, or that it can't roll something it can
  (we once said a gun couldn't get a talent it can). Which talents roll on which weapons and gear pieces is recorded in
  `research/build-database/` (the "spreadsheet": JSON and CSV per section). Builds, the Build Planner and the database
  pages must agree with it. `node scripts/check-rolls.mjs` (part of `npm run build`) checks every build sheet, "these
  roll it too" swap list and planner link against those lists. Lines like "the only X that rolls Y" or "Z can't roll it"
  are checked by hand against the same data before they ship. A fixed copy seen in the game with a talent outside its
  model's list (the tutorial's blue Military 416 comes with Target Acquisition) goes in `src/data/roll-exceptions.json`,
  which the weapon's and the talent's pages both show; the lists themselves stay as the game's Source lists have them.
- When a claim can't be checked yet, say less rather than guess.
- Don't tell readers what we don't know (owner, December 9, 2026): it costs credibility, above all when the answer is
  well known. No "What we don't know yet" sections and no "we haven't seen", "we can't tell you yet", "we haven't
  tested it ourselves" or "we'll add it once we've found it" lines, and don't ask readers to send what we're missing. If
  the answer is out there, find it and source it; if not, leave the point out and log the gap in
  `research/open-questions.md`. Attributing and hedging a creator's claim ("he says", "in his run") stays; so does a
  review saying what we haven't tested (see "Reviews, gear and gift pages").
- Write for readers: use the game's names (no notes correcting what a creator called something) and leave out how we
  worked something out from a screenshot unless the reader needs it.

## Copy: no filler (owner, December 12, 2026)

- Never add helper captions, instructional subtext or explanatory intros under headings or UI controls unless the
  interface is genuinely non-obvious. Let clean headings, clear labels and data speak for themselves. No subtitle that
  restates the heading above it, no "tap a name", "use the filters", "one vote each" hints, no captions under tiles or
  quick links.
- No layout meta-commentary ("see the table below", "the rest of this page explains", "sources are at the bottom").
- How we check things (process, methodology, QA counts) lives on `/editorial-policy/`, which only the footer, /about/
  and /partners/ link to. Not on the home page, the hubs or the tool pages.
- Badges and stamps are compact and factual: a type and a patch ("Creator build · Season 2 · Phase 2"), a count or a
  date ("As of December 12, 2026"). No QA narration ("checked against the game", "verified against source videos").
  The "Last verified for <patch>" stamp on database pages stays: it says which patch an entry was last read in game.
- One affiliate disclosure per page, before the first affiliate link (as near the top as the links allow), plus the
  site-wide footer line. Never one under every button or card.
- These stay, always: H1 to H3 headings and their keywords, titles, meta descriptions, canonicals, JSON-LD, FAQs, data
  tables, verdicts, internal links, breadcrumbs, source credits, and genuine caveats a reader couldn't guess (math
  assumptions, compatibility warnings, the date a price or a list was read). When a hub line carries internal links,
  keep the links in one short factual sentence instead of deleting them.

## Every screenshot and video is an audit

The owner sends screen recordings and screenshots of the game, his own or ones he captured from creators' videos. What
the game shows is the truth, so each one gets a full audit, every time, without being asked:

1. Work out everything it shows (talent Source lists, Armory screens, database cards, loadout and Attributes screens,
   missions, the Base of Operations...), not just the thing it was sent for.
2. Compare all of it with the research data and the site (posts, guides, database pages, the Build Planner) and fix what
   differs, everywhere it appears. Weapon talent Source lists go through
   `research/build-database/tools/talent_sources.py scan <video>`, gear set, body armor and backpack talent lists through
   `tools/gear_sources.py scan <video>`; check their review sheets by eye before using them, then `compile`. Every standard
   weapon rolls 18 of the 67 weapon talents and every body armor or backpack 12 of its 25 talents: a scan that breaks those
   counts has misread something.
3. Add what we didn't know: new facts go into the research records (creator footage into `creator-readings.json` and
   `.csv`) and onto the pages that need them.
4. Look for a better picture than the one we use now (sharper, newer, or an in-game shot where a post still has an AI
   image) and swap it in. Save the best frames of every video to `research/screenshots/library/` as you go (owner,
   December 11, 2026): scenery, fights, new places and screens a future post could lead with, cropped free of player
   names and creator logos, and indexed in its README. Every post needs a picture, and the library is where it comes
   from.
5. Keep the spreadsheet and the assets current: when the records change, rebuild the workbook with
   `tools/make_workbook.py`, recalculate it and send the owner the new copy; keep database icons and post images in step
   with the game.
6. Note anything it can't settle and ask the owner for a recording of it. Log it in `research/open-questions.md`, not in a
   "What we don't know yet" section on the page (owner, December 9, 2026), and check that list on every audit: when something
   settles an item, update the pages it names and delete it from the list. When a build guide needs a screenshot from a
   creator's YouTube video, give the owner the link and timestamp; he captures it (we can't download YouTube).

## Images: in-game only

- Every post image is an in-game picture: a frame from our recordings or a screenshot the owner captured. No purely
  AI-generated images. (The one exception is the owner's own photos of his gear and books, on the pages described under
  "Reviews, gear and gift pages" below.) Editing an in-game picture is fine and encouraged: remove HUD or UI clutter,
  swap the text on a sign or poster for a joke, add a title. It has to still look like the game with something added,
  not like AI art.
- The owner approved one outside photo on November 17, 2026: the AYN Thor handheld on the requirements guide
  (`division-resurgence-ayn-thor-handheld`). Keep it, and add no caption, credit or disclosure text to it.
  The Division 3 Builds post (`/news/division-3-builds-sister-site/`) uses the owner's screenshot of division3builds.com
  as its main picture (his choice, November 17, 2026).
- Don't reuse the same frame across posts; each post gets its own shot.
- Never bash Ubisoft in an edit either.
- How: `research/screenshots/make_hero.py research/screenshots/heroes.json` cuts frames (HUD cleared, optional title,
  optional word swap on a sign) into `research/screenshots/masters/`; owner screenshots go straight into that folder.
  Then `node scripts/build-post-images.mjs` makes the 480/800/1200/1600 px copies and `src/data/post-images.json`; point
  `featuredImage` at the `-1200.webp` copy and write an `imageAlt` that describes what is actually in the picture.
  Cards and post pages add `srcset`/`sizes` from the manifest automatically.
- `research/screenshots/ai-images-to-replace.md` lists the AI images still on the site. Replace them as new footage comes
  in and delete the old files.

## Reviews, gear and gift pages

The owner owns a phone controller and a shelf of Division books, comics and games, and sends photos of them. The pages
built on those (`/reviews/`, the controller guide, the gift guide, the books-in-order guide) follow these rules:

- **Nothing invented.** A review says what the item is, what the owner's photos show, what its maker or publisher states
  and what named review sites concluded. It never claims an experience nobody had (reading it, timing a battery, how it
  feels in the hand) and never carries a score, a rating or star markup unless the owner gave that score himself, in his
  words (`product.score` in the front matter). When he sends his own impressions, add them as his.
- **Paid and sponsored reviews are allowed** (owner's call, December 5, 2026): a company can pay for a review, send the
  item free or lend it, and can check the facts before it goes up. Three things don't change, because the FTC's
  endorsement rules and Google require them: the deal is disclosed at the top of the page in plain words
  (`product.sponsor` in the front matter, which `ProductBox` shows first), the verdict and any score stay the
  owner's own (no deal promises a positive review, and "Nothing invented" still holds), and links the company pays for
  carry `rel="sponsored"` (`paid: true` on a `buy` link). Sponsored guides or news posts work the same way: we write
  them, about something a Division player would use, labeled at the top; never an article the sponsor wrote to rank
  on our name (Google's site reputation abuse policy).
- **Sources.** Product facts come from the object itself (the ISBN, price and credits printed on our copy), the maker's or
  publisher's own page, or a named publication with its date. The research records are in `research/gear/`. Say plainly
  what we have not tested.
- **The console games stay out of Resurgence facts.** The books and comics were written for The Division and The
  Division 2. Describe them as that, and never present their lore as a fact about Resurgence. The only bridge is what
  Ubisoft says about Resurgence itself (New York City, a new storyline, the first wave of SHD agents).
- **Photos.** Cut them with `research/reviews/make_photos.py` (the crops are in `photos.json`, the notes in its README),
  which writes masters to `research/screenshots/masters/`; then `node scripts/build-post-images.mjs`. The originals stay
  out of the repo: it is public, and some were taken at a window. Crop out anything that shows the owner's home, blur
  player names on a phone screen, and keep pictures of inside pages small (1000 px) so they show a book without
  replacing it. In markdown a picture on a line of its own becomes a captioned figure
  (`scripts/rehype-post-figures.mjs`); two on neighboring lines sit side by side.
- **Amazon.** Links are `https://www.amazon.com/dp/<ASIN>?tag=resurgencebuilds-20`; for a book the ASIN is the ISBN-10 of
  the ISBN printed on our copy. Never a price taken from Amazon, never a shortened link. Amazon refuses AI agents, and
  that is its right: do not open its pages by any route. The owner checks new links by hand, with links that do not
  carry our tag, because he must never buy through our own links, and neither may his friends or family.
- **Not a shop.** Reviews stay out of the home page's Latest feed (they have their own row below it), so builds and news
  stay on top.

## Ads: revenue is the number one goal (owner, December 21, 2026)

- Don't turn off any ads: not on a page (`noAds`, `adNotice`), not one kind of ad on a page (`data-blocklist-...`), and
  not by renaming or dropping the markup Journey's script looks for (DESIGN.md, "Ads").
- When an ad covers something of ours, move our element, not the ad (`--ad-bottom` and `--ad-video`).
- A page that reads like an article has in-article and sidebar ads from the day it goes up: `.build-article` and the side
  column.
- The only pages without ads are the ones Google's rules leave no choice about (owner, December 5, 2026): pages kept out
  of search, lists of links and near-empty pages.
- The build fails when a page loses its ads (check 7 in `scripts/audit-indexation.mjs`).

## Shipping

- Build with `npm run build` (it stops on a roll the game doesn't allow), then
  `git checkout -- public/images/.optimized.json` and `node scripts/check-links.mjs` (0 broken). Check changed pages at
  phone and desktop widths.
- Editing a post never changes its date (`lastUpdated` on builds, `publishDate` and `lastUpdated` elsewhere). The home
  page lists posts by date, and a fix must not push an older post ahead of the new ones.
- Nobody pushes a change of the site to `main`. The editor opens a pull request with `siteops.py pr`, Claude with
  `siteops.py claude`. When Cory merges it, Cloudflare Pages deploys it, and a script updates `accuracy-pass-2026-10-28`.
  The one exception: `ops.py publish --state-only` saves `automation/state.json` alone, with `[CF-Pages-Skip]`.
- No em dashes or en dashes in site content.

## Changes by Claude, in T3 Code or in the Claude app (owner, December 22, 2026)

Agents and scripts work on this repo all day. A change that goes around their line breaks something for them. So Claude
uses this one path, also when Cory does not mention it. It wins over other lines of this file about branches and pushes.

1. An audit or an "improve this" job: show Cory the list of findings first (what is wrong, the proof, the files, the
   gain; 10 rows at most). Change what he picks.
2. `python3 ~/OpenBot/Tools/siteops/siteops.py claude start resurgence "<what changes for a reader>"` makes a folder on a
   `claude/` branch. It prints the rules and the files to leave alone. Work only in that folder.
3. No reader-facing text. Put each text job, with the proof of each fact, under "## Text for the editor" in the text of
   the same pull request. The Gemini editor adds the words to that pull request before the review.
4. `siteops.py claude finish resurgence --body-file <file>`, then `siteops.py claude wait resurgence`. Correct what PR Reviewer
   names, then finish and wait again, until it says APPROVED. Then tell Cory one line. He merges with `y`.

One open pull request of Claude for this site at a time. Never push to `main`. Never merge.

No shell on Cory's computer (a cloud session of the Claude app): the same rules by hand. Make a branch `claude/<name>`
from the newest `main`, run the build and the checks of this repo, and open a pull request with the lines `Tested:`,
`AI files:` and `Pages:` in its text. Scripts find it within 15 minutes. The answer is a comment on the pull request.

## Who writes the words (owner, December 17, 2026)

- Gemini 4 Neon writes every word that readers see on this site. Claude, in T3 Code or anywhere else, does not
  write or rewrite reader-facing text, even a single sentence.
- Reader-facing text: post and guide bodies, headings, titles, meta descriptions, FAQ answers, captions, image alt
  text, button and link labels, and text values in data files that pages show.
- Claude may: audit, research, and change code, config, layout, JSON-LD structure, redirects, sitemaps, robots,
  build scripts, and non-prose data values (numbers, IDs, URLs, dates) that a source supports.
- When reader-facing text must change, Claude writes a brief and hands it to the site's Gemini editor:
  1. Write the brief to a file. First line: a short title. Then: the page URL and file path, what is wrong, the
     rule or source behind it (with a link), the facts the text must keep, and what "done" looks like. Do not draft
     the new wording.
  2. Run `python3 ~/OpenBot/Tools/siteops/siteops.py ask <site> <brief file>`. Site codes: resurgence, division3,
     sod3, backuppower.
  3. The editor writes the text and opens a pull request. PR Reviewer checks it. Cory merges.
- The text belongs to a change of code or data that Claude makes: no separate brief. It goes under "## Text for the editor"
  in the same pull request ("Changes by Claude" above), so that the code and its words go live together.
- Cory can lift this rule for one task by saying so in plain words in that thread.

## Site rulebook skills (owner, December 18, 2026)

- To build or change this site (a page type, a template, pages generated from data, a funnel), use the `site-build` skill.
  For an audit, or for fixes from an audit report, use the `site-audit` skill. Both follow the two rulebooks in the skill:
  `references/rules.md` and `references/search-deranking-rulebook.md` (the search de-ranking rules; a new page passes its
  pre-publish gate, section 4.4, and Cory's merge is the human review record, rule AI-01).
- The Site Auditor agent audits this site once a month. Its reports are in
  `~/OpenBot/Shared/audits/resurgence/<date>/` (`site-audit.md`, `site-check-report.json`, and `t3-fix-plan.md` after Cory
  approved fixes). For Phase 2, start from that folder and copy it to `audits/<date>/` in this repo, as the skill says.
- "Who writes the words" still holds, and Claude does the code, templates, config, redirects and guardrails. When a skill
  calls for new or rewritten reader-facing text: text that belongs to Claude's change goes under "## Text for the editor" in
  the same pull request; `siteops.py ask` is only for a text job with no change of code or data. Quote the rule IDs in both.
- Do not push or deploy without Cory's go-ahead. The guardrail files (`scripts/check-site.mjs`, `scripts/deranking-check.mjs`,
  `site-check.config.json`, `RULES.md`, `GATES.md`, the `package.json` wiring) change only in a T3 Code session with Cory, never in
  an agent pull request.
