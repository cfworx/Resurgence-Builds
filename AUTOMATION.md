# Daily content automation (playbook)

> Since December 17, 2026 a change of the site goes live only through a pull request (CLAUDE.md, "Shipping"). Where this
> file says "push", open the pull request: the editor with `siteops.py pr resurgence`, Claude with `siteops.py claude`.

This is the procedure the scheduled **morning run** follows every day. It is written for an AI agent (or a human) starting
from a fresh clone with no memory of earlier runs. Everything it needs to remember lives in `automation/state.json`.
The scheduled task is called "Resurgence Builds morning run" and fires at 5:53 AM Pacific (set up again on November 15,
2026, after the earlier one stopped on November 11). Its prompt points here, so change the procedure in this file.

Goal: each morning, check the official sources and every active source in `automation/sources.json` for anything new
about **Tom Clancy's The Division Resurgence**. If something is post-worthy and verified, write it up in the site's voice,
update the live-state data, run every quality gate, and push to `main` (Cloudflare Pages deploys `main` automatically).
Either way, save what you checked to `automation/state.json` (section 7 explains how to do that without a deploy).

---

## 0. Ground rules (read before every run)

1. **Accuracy is the brand.** Every game fact must come from an official source (list below) or be clearly attributed to a
   named creator or community post and hedged. If you can't verify it, don't publish it.
2. **Never mix up Division games.** The Division Resurgence is a separate game from The Division (2016) and The Division 2.
   Never borrow mechanics, numbers, gear, exotics, talents or modes from them, even when names match (Scorpio, Diamondback...).
3. **Never bash Ubisoft.** No jokes or lines that mock, insult or blame Ubisoft or its developers, nothing that could hurt
   a partnership. Aim the humor at ourselves, the grind, RNG and players. Report bugs and frustration neutrally, and say
   what Ubisoft fixed or is doing. Don't repeat insulting quotes from reviews, press or Reddit.
4. **Voice:** sarcastic, data-driven and funny, "a Reddit shitposter with a journalism degree", written for grown-up gamers
   (lots of dads with jobs). Short paragraphs, headings, tables where they help. Follow `WORKFLOW.md` (its checklist is law):
   no em dashes, titles under 45 characters, descriptions under 150, 3 to 6 FAQs that are funny but factually real,
   author `RapidF5`, internal links, a `## Sources` section.
5. **Don't circumvent blocks.** Reddit is blocked for the agent's web tools; do not scrape it through mirrors, archives
   (e.g. Arctic Shift) or proxies. Only use Reddit data the site owner exports and provides.
5a. **Add something of our own.** No more pure Reddit roundups or patch note recaps (the five old Reddit
   roundups are `noindex: true` since November 26, 2026: kept for readers, out of Google). A patch or community post
   ships only with something original: what the change means for our builds or tier lists, a test, a screenshot from
   the owner's recordings, or a bug written up with how it happens.
6. **Small, safe changes.** At most 2 new posts per run (combine smaller items into one roundup). Never delete content,
   never change slugs/URLs, never touch `astro.config.mjs` redirects or SEO plumbing in an automated run.

---

## 1. Setup

```bash
git clone --depth 1 https://github.com/cfworx/Resurgence-Builds resurgence-builds && cd resurgence-builds
npm ci            # Node >= 22.12
cat automation/state.json
```

The container's shell usually can't reach websites (only package registries and GitHub). Use the agent's web tools
(WebFetch / WebSearch, or a browser tool if the session has one) to read sources.

---

## 2. Sources to check (in this order)

### 2a. Official sources (Tier A: the only sources that can carry a game fact on their own)

| # | Source | URL | What to compare |
|---|---|---|---|
| 1 | Steam announcements (official) | From the shell: `curl -sS "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3749720&count=6&maxlength=0"` (curl reaches it even though the fetch tool refuses it, and it has the full text as soon as Ubisoft posts). The store RSS feed `https://store.steampowered.com/feeds/news/app/3749720/` can lag by weeks (on November 30, 2026 it was still the November 15 copy and missed the Winter Blossom announcement), so it and WebSearch are fallbacks only. The store news page and Community announcements page come back empty without JavaScript. | items newer than `state.steam.latestDate` / not in `state.steam.seen` |
| 2 | Ubisoft Help Center, Patch Notes section | `https://ubisoft-mobile.helpshift.com/hc/en/41-the-division-resurgence/section/539-patch-notes/` | article IDs not in `state.helpCenterPatchNotes` |
| 3 | Ubisoft game news | `https://www.ubisoft.com/en-us/game/the-division/resurgence/news-updates` (a JavaScript page our fetch tool often can't read; fall back to WebSearch `"Division Resurgence" site:ubisoft.com news`) | entries not in `state.ubisoftNews` |
| 4 | Ubisoft News articles | search: `The Division Resurgence site:news.ubisoft.com` | articles not in `state.newsUbisoftCom` |
| 5 | Official X account | WebSearch `TheDivMobile` (our fetch tool refuses `x.com`, so don't fetch it) | status IDs greater than `state.x.latestSeenStatusId` |
| 6 | Official bug reporter | `https://www.ubisoft.com/en-us/game/the-division/the-division-resurgence/bug-reporter/issues` (JavaScript only: try once; if it doesn't render, it's a **manual** source the owner or an interactive session checks with a browser, so don't count it as a failure) | status changes vs `state.bugReporter` (Planned, In Progress, Done) |
| 7 | Help Center drop rates | `https://ubisoft-mobile.helpshift.com/hc/en/41-the-division-resurgence/faq/2522-drop-rates/` | the "Last Updated" age vs `state.dropRates` |
| 8 | Official website | `https://www.ubisoft.com/en-us/game/the-division/resurgence` | the season banner (it showed "Season 2: The Call" on 2026-10-25); a new season or phase banner is news |
| 9 | Ubisoft's YouTube (trailers, showcases, premieres) | `curl -sS "https://www.youtube.com/feeds/videos.xml?user=ubisoft"` from the shell (our fetch tool refuses YouTube, but curl works) and keep entries whose title has "Resurgence". It lists scheduled premieres the day they are posted, days before search engines show them. Resurgence has no channel of its own, and `@TheDivisionResurgence` is **not** official. WebSearch `"Division Resurgence" trailer Ubisoft` only as a fallback | a Resurgence video ID not in `state.youtube.seen` (we missed the Winter Showcase 2026 premiere, posted November 26, 2026, until the owner spotted it) |
| 10 | Owner-provided files | `game_knowledge/transcripts/`, `game_knowledge/reddit/` (gitignored, only present when the owner shares them in a session) | files not in `state.ownerFiles` |

Ubisoft's Instagram (`@thedivmobile`), TikTok (`@thedivmobile`) and the TDResurgenceSEA Facebook page can't be read by our
tools. Don't try to get around that; if WebSearch surfaces a post from them, treat it like an X post found by search.

Notes:
- `NODE_USE_ENV_PROXY=1 node scripts/pull-official-feed.mjs` (also a step of `npm run build`) copies the newest posts
  from Ubisoft's Steam announcements feed into `src/data/official-feed.json`, which feeds the "Ubisoft's latest posts"
  box on `/patch-notes/`. If the run leaves that file changed, Ubisoft has posted something new: read it, cover it if it
  is post-worthy, and commit the file with the run either way.
- Season patch notes have appeared in the Help Center (most phases), on Steam, and on the official subreddit
  (Season 2 Phase 1 was only on Reddit; it's mirrored on The Division Wiki at
  `https://thedivision.fandom.com/wiki/Season_2_Phase_1_-_Patch_Notes`). Smaller hotfix notes have been posted on the
  subreddit by u/TDResurgence (Dev Team) or u/Ticksyy. If a source mentions notes you can't open, say so and wait for the owner.
- Fandom wiki pages for Resurgence weapons are often contaminated with Division 2 data. Use Fandom only for mirrors of
  official text or the community map, never for stats.
- Third-party "codes" and "tier list" sites are mostly SEO filler. Don't use them as sources.

### 2b. Everything else: `automation/sources.json`

Work through every group in the file, every run. Each entry has the URL to check and what to look for; compare with
`state.sources.<id>.lastSeen` and only evaluate newer items.

| Group | What you're doing | Trust |
|---|---|---|
| `data` (Steam reviews, APKMirror, SteamDB, Raijin.gg, Discord counts) | Record today's numbers and versions in `state.snapshots` / `state.sources`. A new Android or PC build is a **lead** that a patch shipped: go look for notes in 2a. | data |
| `community` (Steam discussions, the subreddit via search) | New threads, official replies, problems many players report. Leads only. For the subreddit, only spot new official posts with WebSearch and ask the owner for an export. | community |
| `news` (third-party news, guide and blog sites) | New Resurgence articles since `lastSeen`. Run the checks in 2c on each one. Leads only, never a source. | unverified |
| `streaming` (Twitch, Streams Charts, SullyGnome, Kick, plus the streamers listed) | Check the aggregate pages; they cover every listed streamer. Note Drops campaigns, developer streams and who streamed since the last run. | community |
| `searches` (catch-all WebSearch, including big outlets that block automated reads) | New headlines about the game from anyone. Leads only. | unverified |
| `youtube` (channels with `watch: true`) | See 2d. | community |

If a source won't load, try once more, then mark it (`status: unreachable` or `blocked`, `failStreak` + 1) and move on.
Never use mirrors, caches, archives or scraping services to get around a block.

**Reach links through search in an unattended run.** At 5:53 AM nobody is there to approve a fetch, and the fetch tool
only opens a link without approval when it came from this run's own search results or from a page the run already
opened. A link typed into the task prompt, copied from this file or `sources.json`, or built by hand waits for an
approval that never comes (`PROVENANCE_REQUIRED`). That is what happened on 2026-10-26: the first fetch, the Steam RSS
feed, stopped the run's direct reads. So:

- For each source, run a WebSearch that surfaces it, then fetch the matching URL **from the results**. The URLs in this
  file and in `sources.json` tell you which page is the right one; never fetch them by typing them in.
- Links inside a page you fetched (an article on a Help Center section page, say) can be followed the same way.
  Never type, build or edit a URL yourself.
- Queries that usually surface the official pages: `"The Division Resurgence" site:store.steampowered.com/news`
  (individual Steam announcements), `"Division Resurgence" site:ubisoft-mobile.helpshift.com patch note` (Help Center
  articles), `"Division Resurgence" site:ubisoft-mobile.helpshift.com drop rates`, `"The Division Resurgence"
  site:ubisoft.com` (official site and news). For the data and news sites, search the site name plus
  `"Division Resurgence"`.
- Some sources never show up in search results (the Steam RSS feed, the Discord invite API). Skip them in an unattended
  run and list them in the summary as "needs a direct link"; an interactive session can open them.
- Never fetch a source already known to be refused: the Steam News API, `x.com`, YouTube RSS feeds. Individual streamer
  channels are listed in `sources.json` for reference; the aggregates cover them, so don't open them.
- If even a link from your own search results asks for approval or returns `PROVENANCE_REQUIRED`, stop fetching for
  the rest of the run, finish with the WebSearch checks, and say so in the summary ("couldn't open links today").

### 2c. Trust and verification

- **official** (2a): can be published as fact, cited directly.
- **data** (trackers and Steam's own numbers): fine for their own numbers (player counts, review scores, build or version
  numbers, member counts), with the date and the source named. Never for game mechanics.
- **community** (players, streamers, creators, Reddit exports, Steam threads): only as attributed, hedged creator or
  community claims, the way the build pages credit creators. Never as fact.
- **unverified** (everything in `news` and anything found by `searches`): a **lead**, never a source. Don't cite it,
  link it as a source or copy its numbers. Before using anything it reports, find the same thing in a 2a source; if you
  find it there, cite the official source. If you can't, don't publish it: add it to `state.leads` and list it in the
  summary under "Unverified leads". Re-check open leads on later runs.

Third-party pages vary a lot, and some are written automatically. Treat a page as unreliable (a weak lead at best) if
any of these are true:

- It mixes in The Division (2016) or The Division 2: modes like Summit, Countdown or Descent, gear score numbers,
  Division 2 brand sets, or an exotic described with its Division 2 talent and numbers (several exotics share names
  across the games, so check against our database).
- Its numbers disagree with the official patch notes or with our database (`src/data/*.json`).
- It lists "codes" no official channel posted, or a tier list that changes its title month without changing content.
- It's re-dated: a fresh date on content that doesn't mention the current season, Steam or recent patches.
- It's generic: no specific dates, versions or sources; the same text on several sites; a byline that leads nowhere.
- It announces things no official source has (a Season 3 date, new exotics, a shutdown) without linking Ubisoft.

Never criticize or mock another site or creator on resurgencebuilds.com. If a source is unreliable, just don't use it.

### 2d. YouTube (the owner pulls transcripts)

Don't fetch transcripts or YouTube pages: our fetch tool refuses YouTube (robots rules, confirmed on 2026-10-25), and
refused fetches count against the run. The one exception is Ubisoft's own video feed, read with curl from the shell
(source 9 in 2a): it is official, it is a feed rather than a page, and it is how we see a showcase premiere days ahead. The owner follows the watch-list channels directly (the `rss`
links in `sources.json` work in any feed reader) and shares transcripts. Never work around the refusal. If the owner
shares a list of new videos instead, compare it with `state.youtube.channels.<channelId>` and record what you used. A
video title is not a source for anything you publish.

### 2e. Be first: event watches and the midday news watch

We missed the Winter Showcase on November 30, 2026 by most of a day. Ubisoft had announced it a week ahead, but the
morning run fires once, at 5:53 AM Pacific, and the show started at 9 AM Pacific; Ubisoft's posts went up 17:00 to
17:57 UTC and nothing ran until the next morning. Three rules close that gap:

1. **Every announced date gets an event watch.** Whenever a run (or an interactive session) sees Ubisoft announce a dated
   showcase, livestream, update, maintenance or season start, it creates one-shot scheduled tasks with the
   `create_trigger` tool (`run_once_at`, `initiation: own_followup`): one at the event start plus 45 minutes and one at
   start plus 2 hours. For an update day without a time, one at 15:30 UTC and one at 18:30 UTC. Before creating, call
   `list_triggers` and skip a time that already has an "Event watch" task within an hour of it. Name them
   `Resurgence event watch: <event> (<date>)`. Use the event watch prompt below, filled in.
2. **The midday news watch** (the daily scheduled task "Resurgence midday news watch", created November 30, 2026) runs every day at 10:47 AM Pacific, after Ubisoft's usual posting window (most Ubisoft posts
   land 9 AM to noon Pacific, hours after the morning run). It checks only the fast official feeds.
3. **Watches are quick.** A watch reads `automation/state.json`, then the fast official feeds: the Steam news API and
   Ubisoft's YouTube feed (2a sources 1 and 9, both with curl from the shell) and the Help Center patch notes section
   (source 2). Anything not already in state that section 3 calls post-worthy gets the full treatment right away: a
   complete post (section 4), the live data (section 5), every gate (section 6), publish and IndexNow (section 7). A
   showcase or stream video goes up as soon as Ubisoft's written post or the video's own description gives the facts;
   update the post when more comes out rather than waiting for everything. Prefer updating the post an earlier run
   already wrote over writing a second one on the same news. If nothing is new, the watch ends without a commit and
   without a message. A watch that publishes updates `state.json` in the same commit, so the next run doesn't redo it.
4. **A new date found by a watch gets its own watch** (rule 1), so a stream announced in a patch-day post is covered too.

Event watch prompt (standalone, because each firing starts a fresh session):

> Event watch for resurgencebuilds.com: <event> at <time UTC>. Get the repo cfworx/Resurgence-Builds with add_repo
> (access "push"), clone it, `npm ci`. Read CLAUDE.md, AUTOMATION.md (sections 0, 2a, 2e, 3 to 7) and WORKFLOW.md, and
> follow them. Do the watch in section 2e: check the Steam news API and Ubisoft's YouTube feed with curl and the Help
> Center patch notes, compare with automation/state.json, and if Ubisoft posted anything post-worthy about <event>,
> publish or update the post now, pass every gate, push to main, run IndexNow, and send a short SendUserMessage with
> the live link. Schedule a follow-up watch for any new dated event you find. If nothing is new, end quietly with no
> commit. Never force push. Commit messages end with the attribution lines your session's instructions give.

---

## 3. Is it post-worthy?

| Found | Do |
|---|---|
| New patch notes or hotfix notes | **Patch-notes post** in `src/content/patch-notes/` (full breakdown with "what it means" analysis). Update related data and guides (section 5). |
| New season or phase live, new pass, new exotic | **News post** + patch-notes post if notes exist. Update `src/data/season-status.json`, `CURRENT_PATCH` in `src/data/site-config.ts`, and the exotic list guide. |
| Phase extension, delay, roadmap, new platform, shutdown-type announcements | **News post** (careful, neutral, quote Ubisoft verbatim). |
| Limited-time events with dates, login rewards, Twitch Drops, free gifts, codes | **News post** (combine several into one); update `src/content/guides/division-resurgence-codes.md` if anything is free or redeemable. |
| Bug reporter: a major issue marked Done, or a feature marked Planned | Add to a **weekly bug-reporter roundup** (max one per week), not a daily post. |
| Store offers with no free reward, cosmetic draws alone, generic hype posts | **Not post-worthy** on their own. Mention inside a roundup if one is being written anyway. |
| Anything you can't verify from an official source | **Not post-worthy.** Note it in the run summary for the owner. |
| A claim only a `news`/`searches` site makes | **Not post-worthy** until a 2a source confirms it. Add it to `state.leads`. |
| New numbers from the `data` group (players, reviews, builds, Discord) | **Not post-worthy** on their own. Record them in `state.snapshots`; they can feed a monthly "state of the game" roundup. |
| Streams, Shorts, a creator's take | **Not post-worthy** on their own. A creator transcript the owner shares is (see the last row). |
| Owner-provided Reddit export | A **community roundup** in the "Reddit Highlights" series (see `src/content/news/reddit-weekly-highlights-october-24.md` for the format). Feature constructive, funny and useful posts; skip pure rants; link the threads. |
| Owner-provided creator transcript with a build | A **build post** in `src/content/builds/` crediting the creator (see `misdirection-double-barrel-commando-build-tiktokandy.md`), names verified against `src/data/*.json`. Set `verified: false` (a creator's build we documented, not one we ran), which shows a "Creator build" badge. Say where the numbers come from (his screens, his run) and don't add lines saying we haven't tested it (owner, December 9, 2026). |

---

## 3b. Keep posting: a new post at least every 2 to 3 days (owner's call, December 6, 2026)

Waiting for Ubisoft alone leaves the site quiet for days (December 2 to 5, 2026 had no new post while every run found
"nothing new"). So every morning run also does this:

1. **Is a post due?** Find the newest `publishDate` in `src/content/news/` and `src/content/guides/` (and the newest
   `lastUpdated` of a new build in `src/content/builds/`). If it is **2 or more days old** (America/Los_Angeles), a post
   is due today, even when the official sources had nothing.
2. **Official news first.** If today's news is post-worthy (section 3), that is the post. When the news has its own
   search value (an event with dates, a new mode, a new exotic, a test you register for), it gets **its own post**,
   linked from the roundup, rather than only a paragraph added to an older post. Small facts still go into the post
   that already covers them.
3. **Otherwise, the backlog.** Take the first item in `automation/content-backlog.md` that is marked `ready` and write
   it, following its notes. A backlog post uses only what the repo already holds: official sources already cited on
   the site, `research/build-database/creator-readings.json` (credited and hedged the way the pages already do it),
   `src/data/*.json`. Its pictures come from `research/screenshots/library/` or masters no other post uses (cut and
   index them as CLAUDE.md says). If an item needs something we don't have yet, skip it and take the next one.
4. **Each backlog post has to be worth its own page.** It answers a question players search for that no page answers
   on its own yet, goes deeper than the paragraph that covers it today, and links both ways with the pages that touch
   the topic. Never a rewrite of an existing page under a new title, never two pages for the same search. If you can't
   meet that, skip the item and say why in the summary.
5. **Mark it done.** Move the item to "Done" in the backlog with the date and the live link, in the same commit.
6. **Keep the backlog full.** When a run, an interactive session or a new recording turns up a topic that fits, add it
   as an item (marked `ready`, or `needs: <what>` when it waits on footage or a source). Fewer than 3 `ready` items left:
   say so in the summary.
7. **Ask for the footage that unlocks the rest.** For each `needs: footage` item, the summary lists what the owner
   should look for in his daily YouTube lists (for example "a video titled with Hostile Nest or a nest's name"), or up to
   three candidate videos with title, channel and link, from WebSearch results only (never open YouTube, never fetch a
   transcript).

The limit of 2 new posts per run (section 0) still holds: on a day with official news and a due post, the news post
counts as the due post.

## 4. Writing the post

- **Frontmatter schemas** are in `src/content.config.ts`. News: `title, publishDate, updatedDate?, author, tags, description,
  shareTitle, shareText, faqs, sources?`. Patch notes: `title, version, patchDate, updatedDate?, author, summary, ...`.
  Guides: `publishDate` (first published, never changes) and `lastUpdated` (bump on material updates). A schema error breaks the build.
- **Dates:** `publishDate`/`patchDate` = the day Ubisoft announced or released it (UTC date). Use `updatedDate` when you
  materially update an existing post (it shows "Updated" and feeds `dateModified` and the sitemap).
- **Images:** in-game pictures only (CLAUDE.md), and no new image generation. **Every new post ships with a
  `featuredImage`** (owner, December 11, 2026: a post without a picture looks broken in the Latest feed; any fitting
  in-game picture will do). First choice: a frame in `research/screenshots/library/` that no post uses yet (its
  README lists what each shows): copy it to `masters/<folder>/division-resurgence-<name>.webp`, run
  `node scripts/build-post-images.mjs`, add the row to `research/screenshots/README.md` and fill in "Used on" in the
  library index. Next: cut one from a recording in the session with `make_hero.py`. Last resort: reuse an existing
  in-game image from `public/images/` that genuinely fits the topic (for example
  `news/division-resurgence-server-hotfix-june-26-2026-hero.webp` for hotfix posts). Never reuse an image whose text
  belongs to a different topic or that mocks Ubisoft.
- **Quotes:** short verbatim quotes of official Ubisoft text are fine. Anything from press or creators: under 15 words.
- **Callouts:** `> [!INFO] Title`, `> [!WARNING] Title`, `> [!DANGER] Title`.
- **Internal links:** only to pages that exist (`ls src/content/*`, `src/pages`). Good targets: the latest patch notes,
  `/division-resurgence-interactive-map/`, `/database/drop-rates/`, `/guides/exotic-sealed-caches/`,
  `/guides/division-resurgence-exotic-weapons-list-2026/`, `/guides/division-resurgence-codes/`, `/builds/`.

---

## 5. Keep the live data honest

Update these when a source changes them (and only then):

- `src/data/season-status.json`: the homepage "Live now" strip (season, headline, links, `checked` date) and, in `next`,
  what Ubisoft has said about the next update. `next` and `checked` show in the "Where the game is now" box on
  `/patch-notes/`, the page people land on when they search "the division resurgence update": on every run that
  re-checks Ubisoft's channels, set `checked` to that day, and rewrite `next` the day Ubisoft says something new.
- `src/data/site-config.ts`: `CURRENT_PATCH` and `CURRENT_PATCH_PLAIN` when a new season or phase goes live.
- `src/data/drop-rates.json`: when the Help Center drop-rates article changes. Re-transcribe the whole table (every cache,
  every row) and check each tier sums to its total; never partially update. Update `checked` and `sourceUpdatedApprox`.
- `src/content/guides/division-resurgence-exotic-weapons-list-2026.md` and `src/content/guides/exotic-sealed-caches.md`
  when an exotic is added or changed.
- `src/content/guides/division-resurgence-codes.md`: on the **first run of each month**, re-check the official channels;
  if still no public codes, bump the month in the title and in "Active Codes: <Month Year>", and set `lastUpdated`.
- `src/data/class-tier-lists.ts`: on the **first run of each month**, re-read the published class tier lists it names
  (and look for new ones on the first page of results for "the division resurgence class tier list"). Update each list's
  tiers and date, add or drop lists, and set `CLASS_TIERS_CHECKED` to that day. It feeds `/tier-list/classes/` and the
  one-line summary on `/tier-list/`. A list that now ranks Tech Operator goes straight in.
- Database JSON (`src/data/os-protocols.json`, `weapon-talents.json`, `skill-mod-combos.json`, notes files): when patch
  notes change a value, update it and add a `patchHistory` note where that file supports one. Keep "Last verified" stamps
  as they are (they mean in-game verification, which an automated run can't do). The same goes for `verifiedInGame` in
  `os-protocols.json`, `exotic-weapons.json` and `skill-mod-combos.json`: it records an in-game check (Cory's
  Build-Making Database recordings of October 28, 2026), so when patch notes change an item's value, delete that item's
  `verifiedInGame` instead of leaving it on. Never add `verifiedInGame` in an automated run.
- Interactive map (`src/data/pois.json` via `scripts/build-map-data.mjs`): only when official sources announce new map content.

---

## 6. Quality gates (all must pass before pushing)

```bash
# 1. Frontmatter parses
node -e "const y=require('js-yaml'),fs=require('fs');for(const f of process.argv.slice(1)){const m=fs.readFileSync(f,'utf8').match(/^---\n([\s\S]*?)\n---/);y.load(m[1]);console.log('ok',f)}" <changed .md files>
# 2. No em dashes in changed content
grep -n "—" <changed files>   # must print nothing
# 3. Full build (also runs the indexation audit)
npm run build
# 4. Internal links
node scripts/check-links.mjs
# 5. The build rewrites this cache file; don't commit it
git checkout -- public/images/.optimized.json 2>/dev/null || true
```

Then **re-read every new post against its sources**: list each factual claim and the source line that supports it. Remove
anything you can't support. Check the tone rule (section 0.3) one more time.

---

## 7. Publish

```bash
git add <specific files> automation/state.json
git commit -m "content: <what was published>"
git push origin HEAD:main
```

Update `automation/state.json` in the same commit: add every source item you looked at (published or not) so the next run
doesn't re-evaluate it, and set `lastRun` and `lastRunSummary`.

After a push that published or changed pages, wait until the deploy is live (two to four minutes; check that a changed
page shows the new text), then tell Bing which pages changed:

```bash
node scripts/indexnow.mjs          # pages whose sitemap date is within the last 3 days
```

Bing's index is what ChatGPT, Copilot and DuckDuckGo search, so this is how a new post reaches them the same day instead
of days later. It prints the pages it sent and "accepted". Skip it on `[CF-Pages-Skip]` state-only pushes.

Google needs nothing from you: the GitHub workflow **Google Search Console** (`.github/workflows/google-search-console.yml`)
runs after every push to main. It waits until the live site serves the new commit (the build writes it to `/build.txt`),
resubmits the sitemap through the Search Console API when Google hasn't seen its newest version, and lists what Google
knows about the changed pages (indexed or not, last crawl) in the run's summary on GitHub. It reads the repository
secret `GOOGLE_SERVICE_ACCOUNT_JSON`; without it the run only leaves a warning. To inspect particular pages, run it from
the Actions tab with their paths. Never add Google Indexing API calls: Google only accepts them for job postings and
livestreams, and the service account also serves a job site that depends on that API.

If nothing was post-worthy, still save the state, alone, with a commit message that **starts with `[CF-Pages-Skip]`**
(Cloudflare Pages then skips the deploy, so there's no empty deploy):

```bash
git add automation/state.json
git commit -m "[CF-Pages-Skip] state: daily source check YYYY-MM-DD"
git push origin HEAD:main
```

Keep the lists in `state.json` from growing forever: one `snapshots` entry per list per date (replace today's if you run
twice), the last 60 entries per list, the last 50 `leads`, the last 200 `youtube.suggested` IDs.

---

## 8. Run summary

End every run with a short summary for the owner (it goes to their phone, so keep it scannable):

1. **Published:** titles and live URLs, or "No new post today".
2. **New since last run:** one line per source that had something new, and what you did with it.
3. **Unverified leads:** claims seen only on non-official sites, and whether any official source confirms them yet.
4. **Transcripts:** only when the owner shared transcripts or a list of new videos: what you did with them. Otherwise leave this line out.
4b. **Cadence:** days since the last new post, whether one was due, and which backlog item you wrote (or why none).
4c. **Videos to grab:** what the `needs: footage` backlog items are waiting for (section 3b, step 7).
5. **Numbers:** today's Steam players, review summary and Discord members, with the change since the last snapshot.
6. **Needs the owner:** sources that wouldn't load (and how many runs in a row), official Reddit posts to export,
   anything worth checking in game, and active sources that look like they've gone quiet or new ones worth adding.

Then one line: how many sources you checked out of how many.

## 8b. Pages with a "Checked" date that need a regular look

These pages state what is true "right now", so they go stale by themselves. Re-check them on the schedule below. Change
the facts and the **Checked** date in the text; never change `publishDate` or `lastUpdated` for a re-check (a re-check
must not push the page to the top of the home page).

| Page | How often | What to re-check |
|---|---|---|
| `guides/the-division-2-redeem-codes` | Every Monday | The "What is free right now" table against Ubisoft's Division 2 news list (`https://www.ubisoft.com/en-us/game/the-division/the-division-2/news-updates`): Twitch Drops, Event Pass and event dates. Remove what has ended, add what has started, each with Ubisoft's own post as the source. The codes table only changes when a code has an official source or a named publication behind it. This is the one Division 2 page on the site: its facts never go into a Resurgence page. |
| `guides/division-resurgence-download` | First run of each month | Store links still open, minimum OS on the App Store listing, any new platform or region Ubisoft has announced. |
| `guides/division-resurgence-server-status` | When Ubisoft announces maintenance or an outage | Add a row to "Maintenance and hotfixes so far" with a link to our post about it. |
| `guides/the-division-gift-guide` | Every Monday until December 25, 2026 | Prices on the Ubisoft Gear Shop and publisher pages named in the guide, and that each linked page still exists. Never open Amazon. |

## 9. Waiting for the owner's OK: the official-feed watcher

Not installed. The idea: a GitHub Action that runs `scripts/pull-official-feed.mjs` every 30 minutes and commits
`src/data/official-feed.json` when Ubisoft has posted, so the site republishes within the hour instead of at the next
daily run. It commits to `main` by itself, which is why it needs Cory's yes first (asked November 16, 2026). If he
agrees, the workflow is: a schedule (`7,37 * * * *`) plus manual start, `permissions: contents: write`, check out
`main`, Node 22, run the script, and when `git diff --quiet -- src/data/official-feed.json` reports a change, commit it
as github-actions[bot] with the newest post's title and push. No commit when nothing changed, so no extra deploys.

