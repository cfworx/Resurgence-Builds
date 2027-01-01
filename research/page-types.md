# Page types: what each one is for

The Search Engine De-Ranking Rulebook (v1.1, December 22, 2026) asks for three things per page type: what the reader gets
there and nowhere else (ST-A1), the least data a page needs before it goes into search (ST-A2), and when it is checked
again (AI-14). This file is that record. Nothing in it is shown on the site.

- A new page type gets its row here before its first page exists.
- A page that can't fill its row isn't made, or stays `noindex`. The fix is more facts, never more words.

## In search

Page counts are from December 31, 2026. "After each patch" means WORKFLOW.md, "How to Check the Database Against the Game".

| Page type | In search | What the reader gets | Data behind it | Goes into search when | Checked again |
|---|---|---|---|---|---|
| Builds `/builds/*` | 26 of 26 | A whole loadout that exists: guns, gear rolls, mod sets, OS Protocol and talents, with its creator's video as the source and one tap to open it in the Build Planner | `src/content/builds/`, `planner-specs.json` | It credits a creator and a source, or is marked `original: true` | Rolls: at every deploy (`scripts/check-rolls.mjs`). The rest: when a patch changes a part it uses |
| Weapons `/database/weapons/*` | 86 of 86 | One gun's Armory tier, damage type, stats, every talent it can roll, its official drop odds and the builds that carry it, on one page | `standard-weapons.json`, `weapon-talent-sources.json`, `drop-rates.json` | It has an Armory record | After each patch |
| Exotics `/database/exotic-weapons/*` | 7 of 7 | How the fixed talent works, its stats, and where the gun drops today | `exotic-weapons.json`, `drop-rates.json` | It is in the game | After each patch and each new phase |
| Gear sets `/database/gear-set-effects/*` | 16 of 16 | The 2, 3 and 4-piece bonuses, which pieces can carry the set, and the builds that run it | `gear-set-effects.json`, `gear-sources.json` | It has a card in the Build-Making Database | After each patch |
| Weapon talents `/database/weapon-talents/*` | 36 of 69 | The effect, every weapon that can roll it, and where it pays off in a build | `weapon-talents.json`, `weapon-talent-sources.json`, `weapon-talent-notes.json` | It has 150 words of its own (`src/utils/indexability.mjs`) | After each patch |
| Skill mod sets `/database/skill-mod-combos/*` | 16 of 90 | The 2 and 3-piece effects from the card, and who wears the set for what | `skill-mod-combos.json`, `skill-mod-combo-notes.json` | It has 150 words of its own | After each patch |
| OS Protocols `/database/os-protocols/*` | 41 of 66 | Talent, main stat and attributes from the card, its official drop odds, the readers' rank and the builds that use it | `os-protocols.json`, `drop-rates.json` | It is High-End or Superior, or Brains Over Brawn | After each patch |
| Database lists `/database/*/` | 11 of 11 | The full list in one place, with filters: weapons, gear, talents, attributes and their roll ranges, sets, protocols | The files above, `armory-gear.json`, `bonus-attributes.json` | The list is complete | After each patch |
| Drop rates `/database/drop-rates/` | 1 of 1 | All 13 caches of Ubisoft's table, searchable by item | `drop-rates.json` | Each tier adds up to its total | When Ubisoft's article changes |
| Class pages `/class/*` | 5 of 5 | What a specialization does, the numbers on its skills, and every build for it | `src/pages/class/[spec].astro` | It is in the game | After each patch |
| Tier lists `/tier-list/*` | 3 of 3 | Builds and OS Protocols ranked by readers' votes, classes by the average of four named and dated lists | Votes (VOTES.md), `class-tier-lists.ts` | There are votes or named lists to count | Votes: at every deploy. Class lists: first run of each month |
| Interactive map | 1 of 1 | 362 pins in one place, with codes and directions where they are known | `pois.json` | Each pin has a source | When the game adds places |
| Build Planner `/builder/` | 1 of 1 | The stats of any loadout before you farm it, and a link to share it | The item data above | It adds up like the game's stat screen | When item data changes |
| Guides `/guides/*` | 52 of 52 | One question, answered from the game, Ubisoft's pages or a named creator | `src/content/guides/` | No other page here answers that question | AUTOMATION.md 8b for what is true "right now". The others: when a patch touches them |
| News `/news/*` | 40 of 45 | What happened, Ubisoft's source, and what it changes for a player | `src/content/news/` | It is post-worthy (AUTOMATION.md section 3) and adds something of our own (rule 5a) | When its event ends: say so at the top |
| Patch notes `/patch-notes/*` | 10 of 10 | The changes of one patch and what they mean in play | `src/content/patch-notes/` | Ubisoft published the notes | When Ubisoft edits them |
| Reviews `/reviews/*` | 7 of 7 | What the owner thinks of a thing the owner has, with the owner's photos | `src/content/reviews/`, `research/reviews/` | The owner has it | When the price or the edition changes |
| Creators `/creators/*` | 3 of 3 | One creator's builds on this site, side by side | `creators.ts` | The creator has 2 or more builds here | When a build is added |
| Tag pages `/tag/*` | 4 of 295 | A short answer on the topic, then the pages about it | `tag-intros.json` | The tag has an intro there | When a fact in the intro changes |
| Translations `/<lang>/guides/*` | 10 of 10 | The crossplay and download guides in German, Spanish, French, Japanese and Portuguese, with the game's own terms | `src/content/translations/`, `research/translations/` | Someone who knows the language wrote and checked it (TRANSLATIONS.md) | When the English guide changes: the build lists the ones that are behind |

## Kept out of search on purpose

- Weapon talents, skill mod sets and low-tier OS Protocols that miss the line above. They stay live because builds use them,
  and links go to their place on the list page.
- The 291 tag pages without an intro, and the five old Reddit roundups (`noindex: true` since November 26, 2026).

## One question, one page (AI-07)

Search `src/content` for the question before a new guide or news post. Pages that sit close together, and what keeps them
apart:

| Topic | The page that answers it | Near it |
|---|---|---|
| Steam release | `/news/division-resurgence-coming-to-steam-pc-2026/` | `/news/steam-release-date-august-5/` answers the same search: a merge or a redirect is the owner's call. `/guides/division-resurgence-steam-pc-guide/` is about playing on PC today |
| Which class to play | `/guides/which-specialization-to-pick/` | `/tier-list/classes/`: how published lists rank the classes |
| Exotic weapons | `/guides/division-resurgence-exotic-weapons-list-2026/`: how to get each one | `/database/exotic-weapons/`: stats and talents. `/tag/exotic/`: every post |
| A new phase | Its patch-notes page: the full change list | Its news post: what to do first |
