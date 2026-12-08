# Content backlog

Posts the morning run writes when a post is due and Ubisoft had nothing new (AUTOMATION.md section 3b). Take the first
`ready` item, follow its notes, then move it to "Done" with the date and the live link.

- `ready`: everything it needs is already in the repo (cited official pages, `creator-readings.json`, `src/data/`,
  the screenshot library).
- `needs: footage`: waits on a recording or a creator video the owner captures. The run lists what to look for in its
  summary.
- `needs: source`: waits on an official post.

Every item must be worth its own page (section 3b, step 4): a question players search for that no page answers on its
own yet. Link it both ways with the pages named in its notes.

## Open

1. `ready` **Weekly Bounties guide** (guide, category Endgame). One page for "division resurgence weekly bounty": the
   tab, the three targets and the Main Target, how targets start hidden and get revealed by open world activities
   (hossAIN's board), the Hunt button and the Target Instance card (Solo or Co-op, difficulty, reset countdown), the
   Sunday reset, rewards (OS Protocols, T0 gear, the gold OS Protocol on the fourth boss per Died Again Gaming, hedged),
   and this season's named targets so far (Gearhead, Frag Man, Trey, Juggernaut Paredes, Ziegler). Sources: the
   Weekly Bounty readings in `creator-readings.json` and the endgame tips section, which then links to this page and
   keeps a short summary. Pictures: the Gearhead Target Instance card is already used by the endgame tips, so cut a
   new frame or use a library frame. Also in the readings: the week of December 7 (Arturo "Juggernaut" Paredes at the
   Underground Water Distribution Facility, PYM GameCat) and the kill line that names Pass XP.
2. `ready` **Open world activities guide** (guide, category Farming): Supply Run, Arms Deal Disruption, Outpost
   Restoration, Hostage Rescue and world events. What each asks you to do (the ISAC and JTF lines in the readings),
   what one pays at level 22 (Supply Run: XP 4,936, 2 Electronics Alpha Components, 800 Specialization XP), the daily
   quest that wants one, how they reveal Weekly Bounty targets, and the creator advice already on the endgame tips
   page (10 a day, components for specialization upgrades). Say plainly what we have not seen (rewards at level 40).
   Sources: hossAIN readings 2026-12-05, the endgame tips. Link from: endgame tips, gear farming guide.
3. `ready` **Encrypted Data and the Encrypted Store** (guide, category Endgame): what Encrypted Data is, where it comes
   from (25 per Main Mission Playlist session, other sources in the readings), what the store sells and for how much
   (the Tactical Augmentation Module prices in the Winter Blossom patch notes post), and TikTokAndy's hedged weekly
   math. Check `src/content/` first: if a page already answers it, add to that page instead and mark this item done.
4. `ready` **Best weapons: what the documented builds run** (guide, category General). One page for "division
   resurgence best weapons" and "weapon tier list". Why: Search Console sends "the division resurgence weapon tier
   list" to the home page (position 2, November 2026), and in the December 7, 2026 AI answers check Google's AI Mode
   answered "What is the best weapon right now?" from a Reddit thread and named no page of ours. Count the weapons
   across every build sheet in `src/content/builds/` (primary and secondary, by specialization and by patch), list the
   most used with the talents those builds run on them (the roll lists in `research/build-database/` decide what can
   roll), then the exotics and where each comes from. It is a count of what named builds run, not our own ranking: say
   so, name the creators, and give no S to D tiers unless players vote them (VOTES.md). Link from: /builds/,
   /database/weapons/, the exotic weapons list.
5. `needs: source` **Horde Experiment first look** (news). After December 8: from Ubisoft's posts and from tester
   footage the owner captures (no NDA). Map name, wave count, bosses, what supply drops hold, the leaderboard. Update
   `/news/horde-experiment-live-test-december-8/` for small facts; a new post only for a real first look with in-game
   pictures.
6. `needs: footage` **New Hostile Nests: where to find them** (guide). Condemned Subway Station (Heroic), Deserted
   Nightclub (Heroic) and Ravaged Lounge (Challenging), from the Winter Blossom patch notes. Needs a recording or a
   creator video that shows each nest's location on the map. Also add them to the interactive map. Ask the owner for
   videos titled with "Hostile Nest" or a nest's name.
7. `needs: footage` **Deadlock build** (build). A creator video that opens a full loadout with Deadlock equipped (gear,
   talents, attributes, specialization). Ask the owner for videos titled "Deadlock build".
8. `needs: footage` **Demolitionist cards for the Jackpot build** (update, not a new post). The December 8 build page
   (`/builds/demolitionist-jackpot-fire-cycle-build-ggreborn/`) was read from a two-second loadout screen: no
   attributes, no body armor or backpack talents, no skill mod names, and no Cluster Grenades skill screen. Ask for a
   Demolitionist video that opens the gear cards and the Combat Skills tab, then fill the page in.

## Done

- 2026-12-08: Demolitionist build after the Winter Blossom buff (from GGReborn's December 8 video, in a session with
  the owner): https://resurgencebuilds.com/builds/demolitionist-jackpot-fire-cycle-build-ggreborn/
- 2026-12-07: Main Mission Playlist guide (written in a session with the owner, from GGReborn's December 7 video):
  https://resurgencebuilds.com/guides/division-resurgence-main-mission-playlist-guide/
- 2026-12-06: Horde Experiment, dates, rewards and how to join:
  https://resurgencebuilds.com/news/horde-experiment-live-test-december-8/
