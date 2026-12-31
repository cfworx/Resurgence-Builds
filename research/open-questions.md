# Open questions

What a page needs but no recording or official source has settled yet. Pages never tell readers what we don't know
(owner, December 9, 2026): no "What we don't know yet" sections, no "we haven't seen" or "we'll add it once we've found
it" lines. The gaps live here instead. Check this list during every audit: when a recording or source settles an item,
update the pages it names, add the reading to `build-database/creator-readings.json` and `.csv`, and delete the item
here. Each item says what would settle it, so the owner knows what to record.

## Damage Reduction

Pages: the stats guide (`#health-armor-and-the-80-cap`) and the Perpetual Motion, Muscular Nurse and Unflinching builds,
whose totals are "on paper".

- **Do talents and buffs multiply like the rolls do?** Gear and gun rolls do: LtFoe's sheet of June 2026 went from 20.08%
  to 26.65% with an 8.23% roll. Steady Suppression, Overwhelming Power, Provocateur's stacks and Tough Customer's "Weapon
  Damage Reduction" don't show on any sheet we have. Settles it: a test with the same enemy, with and without one of these
  talents, or the shield tab of the Attributes screen before and during a talent.
- **Where SannoNYC's 9.75% comes from.** Two 5% module stages (mask and knee pads) make 9.75%, and no gear or gun card in
  `RVgOTMB4B8o` has a Damage Reduction roll; only the mask's stage (2/3) is readable. Settles it: the knee pads' card and
  the skill mods of that build.

## Weekly Bounties

Pages: `/guides/division-resurgence-weekly-bounties-guide/` (and the summary in endgame tips).

- **Does the open world find step come back every week at level 40?** hossAIN's level 22 board (December 5) had every
  target at "Unknown location" with two activities each, and so had Granados and Deadeye on kamokurii's level 40 board
  in June (`XAglFqnUGiI`); the level 40 boards of PYM GameCat, AbahKucingT and GGReborn already showed every location.
  Settles it: a level 40 board right after the Sunday reset.
- **What a Replay pays,** for a regular target and for the Main Target. The board lists it after the claim (Banjru,
  `kLIQNDeEU18`, 0:25 and 6:50): a blue OS Protocol, gold T0 gear and XP 27,175 for a regular target, a purple OS
  Protocol, gold T0 gear, XP 27,175 and SXP for the Main Target. Settles it: a replay and its end screen.
- **Why some regular kills pay gear and Pass XP and others nothing but credits and Specialization XP.** Trey
  (`3RXfI8D2F9I`, the third target of its week) and Gearhead on December 20 (`TVIpX41E7zw`, the first target of its
  week) paid no gear; PYM GameCat's Juggernaut and Frag Man runs of December 7 and 9 paid 80 Pass XP and three level 40
  items each; Gearhead on December 13 (`1kqjvFW9M98`), Frag Man on December 15 (`oLYWcKNnSZQ`), Juggernaut on December
  17 (`Evg-AoCVdNs`) and Trey on December 22 (`SBQWaNz54a0`, with a blue Steadfast on top) paid three level 40 items
  and a green OS Protocol with no Pass XP. Settles it: more regular-target end screens, ideally the same target from
  two accounts.
- **Whether Teardown's claim also carries a gold OS Protocol.** Ziegler's did, and so did Stone Cold's, two times.
  Settles it: a Teardown claim.
- **When a claim pays the 80 Pass XP.** Ziegler's (December 3) and the duo's Juggernaut claim had the tile; the claims in
  `kLIQNDeEU18` and `v_bv8WO4NUQ` had none, both with the Pass at Level 50 Max. Settles it: a claim with a Pass below
  that level in the same week.
- **The hour of the weekly reset.** AgentHuntzman says Sundays; the cards' countdowns pointed to five Sundays in a row,
  November 29 to December 27. In `kLIQNDeEU18` the bounty card (2 d 7 h at 0:30) and the Daily Quests (7 h 32 min at
  0:09) run out at the same hour. Settles it: a countdown with the time it was recorded, or Ubisoft.

## Dark Zone currencies

Pages: the Weekly Bounties guide (the Main Target claim's "300 of a currency with a purple biohazard icon") and the Dark
Zone guide (Q Building's card: "two Dark Zone currencies (150 and 120)").

- **Which currency is the purple biohazard hexagon, and which is the purple circle "R"?** One is DZ Credits, the other
  DZ Intel. PYM GameCat's Q Building clear paid +180 DZ Intel and +150 DZ Credits against a card listing 150 ("R") and
  120 (biohazard), which doesn't settle it. Settles it: hovering either icon on the Dark Zone map or at the vendor.
- **What caps the two currencies?** The Dark Zone lobby shows the biohazard one at 6565/20000 and the "R" at
  7700/10000 (Sergey Savchenko, `tsdeat1Q3Zc` 5:30). Weekly earning caps or wallet caps isn't on screen. Settles it:
  the info buttons beside them, opened.

## Winter Blossom's Hostile Nests

Pages: `/guides/how-to-farm-purple-gold-mods/` (the Condemned Subway Station section), `/division-resurgence-interactive-map/`
(the Hostile Nests layer), the Winter Blossom patch notes and roundup (the nest lines). Add the nests to the map once
they're placed.

- **Where the Condemned Subway Station and the Abandoned Office are.** PYM GameCat's videos start at the entrance
  (`1yP9iVtBFP8`, `yK0rMbp_pOQ`). The Dark Zone landmark "Abandoned Office" in `src/data/pois.json` is another place.
  Settles it: the map with their markers.
- **Ravaged Lounge (Challenging):** its card, boss and map spot.
- **The Deserted Nightclub pin on our map.** The December stream `oQcXtZj08OM` shows its card, its boss ('Rhino') and its
  marker just west of the Pennsylvania Plaza label (master `guides/division-resurgence-deserted-nightclub-heroic-nest-map`,
  720 x 480). Settles it: a sharper map capture with the marker, to place the pin.
- **Who holds the Deserted Nightclub.** The loading screens are no proof: they are lore cards, The Cleaners in
  `oQcXtZj08OM` and The Rikers in `KnxNtS9Di0c`. Settles it: Ubisoft, or a mission text that names the faction.
- **Can the chest of a repeat hold gold?** The Deserted Nightclub's held purple mods and no gold on December 19
  (`Fr4Kgk8kT4g`, 2:55) and on the repeat of December 22 (`KnxNtS9Di0c`, 2:27). Settles it: more repeats of a Heroic nest.
- **How often a Field Proficiency Cache holds a T2 piece, and whether its skill mod always follows the specialization.**
  RogueMadras opened twelve on screen as a Demolitionist (`TDH3imYJkYo`, 3:05 to 4:49): no T2 among the 24 pieces, and
  every skill mod was for Demolitionist. Settles it: twelve or more caches opened on another specialization.

## Legendary missions

Pages: `/guides/division-resurgence-endgame-tips/`, `/guides/division-resurgence-gear-farming-guide/`.

- **What "XP bonus expired" on a Legendary end screen means, and when the bonus comes back.** TeckDeckV2's two solo
  clears of On The Radio (`7cGGTiC-2eo` 7:39, `7Arpy1n2vTI` 12:01) paid no gear and a fifth of the usual Field
  Proficiency. Settles it: the game's own help text, or the same player's next clear with the bonus back.

## World events

Page: `/guides/division-resurgence-world-events-guide/`.

- **Outpost Restoration's objectives** (the steps the HUD lists). Settles it: a recording of one from start to finish.
- **What a world event pays at level 40 since Season 2.** The page has the June amounts (`XAglFqnUGiI`: Supply Run, Arms
  Deal Disruption and Hostage Rescue). Settles it: the end screen of each in a recording from after December 1.
- **The daily cap of 10** comes from AgentHuntzman (April) and Died Again Gaming (June), both before Season 2 Phase 2.
  Settles it: the 11th world event of a day and its end screen.

## Interactive map

Page: `/division-resurgence-interactive-map/`. The "partial" flags came off the filter list and the popups on December
9, 2026; `wip: true` stays on the categories in `scripts/build-map-data.mjs` so we know which layers are incomplete.

- **World Events, Hostile Nests, Nest Investigations and Missing Signals** are not fully mapped. Settles it: map
  captures of each district with those layers' markers.

## Main Mission Playlist

Page: `/guides/division-resurgence-main-mission-playlist-guide/`.

- What unlocks Heroic (locked on GGReborn's screen on December 2, open by December 7).
- The numbers on the Normal and Hard cards.
- The Key Rewards row with no modifier, if the game lets you start without one (Heroic, body armor targeted: one
  modifier T1, T1 and T0 in Sergey Savchenko's `tsdeat1Q3Zc`; two T2, T1 and T0; three T2, T2 and T1). Settles it:
  the lobby with no box ticked.
- What "Owned" counts on the Targeted Loot card. Not the pieces in the bag: Sergey Savchenko's body armor card read
  Owned: 0 with 29 body armors in his inventory (`tsdeat1Q3Zc` 3:54 and 9:40).
- Does the crate at the end of a Playlist mission hold the Targeted Loot? Sergey Savchenko says so (`tsdeat1Q3Zc`
  1:02:20); the guide gives it as his claim. Settles it: a Playlist run that opens the end crate on screen.
- How many modifiers are in the rotation (fifteen seen so far), and the date of PYM GameCat's Grand Finale run
  (`0wAeaFHJepw`; Last Stand, Improvised Engineer and Grand Finale), which the guide gives as "December".

## Elite Mission Challenge

Pages: endgame tips (Precious Cargo, Liberty and Justice for All and Water is Life sections), the gear farming guide.

- **The full Multi-Armored Enemy text.** Every capture so far cuts it off after "In every battle, you'll face enemies
  with 3 different"; the pages say armor types, after the feature's name. Settles it: the tooltip opened in full.
- **What the Lone Wolf Buff is.** The Lone Wolf Challenge card read "Lone Wolf Buff time left: 18d 22hr" on December 10
  (GGReborn). In Sergey Savchenko's video (week of December 6) it read "1d 14hr", the same 1 day 14 hours as
  his Ambushed replay's "Armor Weaknesses refresh in", so the timer restarted between the two. Page: endgame tips
  (Lone Wolf section, which quotes the card only).

## Damage types and armor colors

Pages: `/guides/damage-types-color-bar-weakness-guide/`.

- **How much less a bullet of the wrong type does to armor.** The guide once said 60 to 70 percent, with no source. Skill
  hits are settled (GGReborn, `Q92ubR8ab_w` 11:42 and `ke1hPFTdUec` 13:22). Settles it: one gun, body hits without a
  crit, on armor of its own color and on another color, at the same enemy level.
- **Does Oxidizing Swarm change its damage type at a gun swap?** GGReborn's Oxidizing Hive took the new gun's type and the
  Chemical Trap kept the old one. Settles it: a swap while only the Swarm is out.
- **Small extra factors in Collateral Damage's numbers** (1.05, 1.10 and 1.12 on some enemies, `Q92ubR8ab_w`). Settles it:
  a proc on known enemies with the buffs on screen.
- **Do players carry an armor color in Conflict or the Dark Zone?** The guide once said no, with no source. Settles it: a
  fight against players with an enemy's bar on screen, recorded after December 1.
- **What the (i) next to Armor Weakness says about the change.** One card read "Armor Weaknesses refresh in: 1 Days 14
  Hours" (`tsdeat1Q3Zc`, 15:10). Settles it: the same countdown with the time it was recorded, and the card after it.

## Deadlock

Pages: `/news/deadlock-exotic-what-we-know/`, `/guides/division-resurgence-exotic-weapons-list-2026/`,
`/database/exotic-weapons/deadlock/`. The Armory blueprint (PapiKimchi's December 10 stream, then the owner's screenshots of
December 12) settled the base numbers, both talent lists (nine each), the proficiency levels 1 to 4 and the T2 numbers.

- **AimersX Remanzo's 70-round magazine.** His level 1 copy read MAG 70 on December 5 (`l8JTi1XOkFg` 0:15) with no mods;
  the blueprint and PapiKimchi's level 1 copy read 60. Possibly a magazine bonus elsewhere in his build. The pages give 60.
- **Where the trailer's +24% comes from.** Level 1, level 20 and the blueprint all read +4% per enemy, up to 5 stacks.
- **Optimal Range and Movement Speed at level 1.** The blueprint doesn't list them; the pages use the level 20 copy's
  15m and 95. Settles it: Deadlock in the Build-Making Database, which would also give the database page its card picture.
- **Deadlock's proficiency quests 5 to 10** (the screenshots show 1 to 4).

## Weapon proficiency

Page: `/guides/division-resurgence-weapon-proficiency-guide/`.

- **Quest lists we haven't recorded:** levels 1 to 3 of the Double Barrel Shotgun, and every list for LMGs, marksman
  rifles, pistols and the other shotguns. Settles it: the Proficiency tab of one gun per class.
- **Points per Armory level.** GGReborn needed 388 for level 62 (`RLycRfnUVtU` 0:17). Settles it: the reward list at
  several levels.
- **Does an unclaimed Armory level hold back its bonus?** Level 61 stood at +12.00%, 60 levels' worth, with its Claim
  button still open. Settles it: the same screen before and after the claim.
- **What level 100 pays in Basic Credits,** and the names of its eagle tile and of the plate material. Settles it: a tap on
  each tile.
- **Do headshots count as weak points?** Died Again Gaming said yes in June; GGReborn says to test it first. Settles it:
  the counter before and after a headshot kill.
- **Where the modules go when a tier upgrade removes them.** Settles it: the inventory before and after an upgrade.
- **What each gear module stage costs.** The weapon stages cost 1, 1, 2, 3 and 4. Settles it: the Tactical Augmentation
  tab of one gear piece.
- **Does the MP7's stage 1 have a second bonus** besides +10% Skill Intensity? Settles it: its Tactical Augmentation tab.
- **Does the Encrypted Store let you pick the class or slot** of a weapon or gear module? Settles it: the window behind
  each of the two items.

## Classified Ops passes

Pages: `/news/run-and-gun-pass-rewards/`, `/guides/division-resurgence-exotic-weapons-list-2026/`, the Winter Blossom
patch notes and roundup.

- **Levels 48 to 50 of the older passes,** and the tracks of Ops 3 and Ops 4. If they follow Ops 1, 2 and 5, Scorpio and
  The Bighorn are free at level 25 too. Settles it: a scroll through both.
- **Run & Gun's premium 6 and 7:** which tube is the Muzzle and which the Barrel. Settles it: a tap on each.
- **The small blue gun tile next to six of the skins** (premium 10, 15, 20, 30, 40 and 45). Settles it: a tap on one.
- **Does a restored Elite Pass bring everything back?** The game's notice says Premium & Elite Passes "have been restored".
  Settles it: the pass list of an account that owned an Elite Pass before December 1.
- **Does Targeted Loot work in the regular Dark Zone?** Its lobby shows the slot (`TDH3imYJkYo` 1:42). Page: the Dark Zone
  guide. Settles it: a run with a target set and its drops.

## Story and collectibles

- **What the Trust Draper answer leads to** in Ambushed. Afflicted Gamer picked Don't trust Draper. Page:
  `/guides/division-resurgence-ambushed-mission-walkthrough/`. Settles it: a run that picks Trust Draper.
- **ECHO 02 (Squab) and ECHO 03 (Building Spring Blossom):** their Collectibles entries (district and scene). Their
  table cells are blank. Page: `/guides/division-resurgence-echo-locations/`. Settles it: the ECHOs page of the
  Collectibles screen with each one selected.
- **Whether the Collectibles screen counts Ambushed's two ECHOs** (the guide counts 24). Same page. Settles it: the
  ECHOs counter before and after the mission.
- **The other 12 encrypted crates.** The developers said 33 and the New York City Collector commendation asks for 33;
  the community map lists 21. Page: `/guides/division-resurgence-safe-codes/`.
- **Do SHD crates refill after opening?** The FAQ was taken out. Can SHD crate 12 (Chelsea courtyard, blue barriers)
  be reached now? The barrier line comes from the footage of November 20, 2026 (`creator-readings.json`, topic
  "Collectibles: SHD crates"). Page: `/guides/division-resurgence-shd-crate-locations/` (and the crate 12 note in
  `pois.json` and `map-sources/game-checks.json`). Settles it: a revisit after opening; a recording at crate 12.
- **What the other reward stages of the ECHO and Mysteries collections pay.** One stage of each was recorded. Pages:
  `/guides/division-resurgence-echo-locations/`, `/guides/division-resurgence-collectibles-guide/`. Settles it: the
  Rewards ring of both with each stage opened.

## Specializations, attributes and new players

- **The Field Medic's difficulty stars** on the Change Specialization screen (Tech Operator 1, Demolitionist 2, Vanguard
  3, Bulwark 3.5). Page: `/guides/division-resurgence-beginner-guide/`. Settles it: the Field Medic card on that
  screen.
- **How Ubisoft schedules New Agent Training** (does it start with a new account?). Porps's ran October 26 to November
  9. Same page.
- **The exact stash timer.** Packages expire: a ten-hour-old "Dropped Items" package read "Expiration Time: 2 day(s)"
  in Sergey Savchenko's video (`tsdeat1Q3Zc` 12:48), which fits TikTokAndy's 48 hours if the game rounds up. Pages:
  the beginner guide, the mod farming guide, `/news/inventory-expansion-planned/`. Settles it: a package's expiry read
  right after it arrives, or Ubisoft.
- **The M32A1's shots per volley.** The specialization guide says five; Sergey Savchenko's commentary seems to say six
  (`tsdeat1Q3Zc` 27:28, hard to make out). Page: `/guides/which-specialization-to-pick/`. Settles it: the launcher's
  ammo count on screen, or its skill card.
- **Three Artillery Turrets at once?** Sergey Savchenko says enough Skill Intensity and Skill Cooldown on gear and mods
  lets a Demolitionist place three (he has two; `tsdeat1Q3Zc` 57:53). No page says it yet. Settles it: the skill card
  or three turrets down on screen.
- **Do drops lean toward what you wear and carry?** Sergey Savchenko says gear sets you wear and weapon classes you
  carry drop "more likely, not always" (`tsdeat1Q3Zc` 4:48). Winter Blossom's notes only mention removing a mission
  loot bias. No page says it. Settles it: Ubisoft saying so, or a long drop log.
- **Do weapon rolls at the Dark Zone vendor follow the active specialization?** Two pages said so without a record
  behind it, and both lines came out on December 23, 2026. Pages: `/guides/which-specialization-to-pick/`,
  `/news/division-resurgence-news-may-20-2026/`. Settles it: the vendor's Warlord opened once on a Firepower and once on
  an Engineering specialization.
- **A table of SHD level bonuses.** Porps's stream shows one level-up adding +0.50% Max Health and +40 Health. Page:
  `/guides/division-resurgence-endgame-tips/`. Settles it: the SHD level screen.
- **Did Season 2 Phase 2's "enemy takes increased damage" fixes include Corrosion?** Page:
  `/guides/which-specialization-to-pick/`.
- **The crossplay selector's options** (added in Season 2 Phase 1). Page: `/guides/division-resurgence-crossplay/` and
  its five translations. Settles it: a capture of the selector.
- **What gates Elite Patrols** for players who never see them (u/Rock3tPunch, 300 hours). Page:
  `/news/reddit-weekly-highlights-october-24/`.

## Builds and talents

- **Tier II text for 39 weapon talents.** Their pages hide the "Upgraded" block until `upgradedDescription` is filled in
  `src/data/weapon-talents.json`. Settles it: each talent's rank II card in the Build-Making Database.
- **Neverending's new tooltip in the game** (Winter Blossom rewrote it; our text is the patch notes'). Page:
  `/database/weapon-talents/neverending/`.
- **GGReborn's Demolitionist Jackpot build:** which skill landed the 2,092,864 on Lena Kowalski in the December 8 run
  (the December 10 video settled the rest: every card is on the page). Also the second mod on his backpack, holster and
  knee pads, which he hovers past. Page: `/builds/demolitionist-jackpot-fire-cycle-build-ggreborn/`.
- **PYM GameCat's Tactical Pharma build:** which skill mod sets he runs (he never opens the mod cards). Page:
  `/builds/tactical-pharma-jackpot-mechanical-expert-build-pym-gamecat/`.
- **How iFozzy's Enhanced ACR-E got In Sync,** which isn't in the ACR-E's pool. A roll exception candidate for
  `src/data/roll-exceptions.json` once we see the card. Page: `/builds/aegis-chad-glass-cannon-tech-operator-build-ifozzy/`.
- **Noise Complaint's real blast radius,** and whether the Field Grenadier mods Area Denial and Thermobaric Grenades
  help it. Page: `/builds/noise-complaint-skill-radius-demolitionist-build/`. Settles it: a measured blast in game.
- **Builds to run again after the balance changes:** AgentHuntzman's leaderboard Vanguard (last run in May 2026),
  Involuntary Nap Time, the Milkshake Machine (Dominating Presence's Multi-Shot is tooltip math), the Scorpio verdict
  and the Milkshake DoT read on the exotic weapon database pages.
- **Which mod cuts a Military MK46's magazine to 40?** The Build-Making Database card reads 100 (TikTokAndy's copy
  with a +30% extended magazine read 130), but Afflicted Gamer's level 46 T2 copy reads MAG 40 on its inventory card
  (`9RCwrW1yPsA` at 4:53). The site shows only the card's RPM for loadout copies, so nothing on a page depends on it yet.
- **Unrecorded weapon stats and handling for build swap picks:** magazine sizes for RPD, Black Market RPK-74 E, Black
  Market AK-74, Custom 416 G3 and M700 Carbon; fire rates for Converted SMG-9 A2 and Mk16; RPM and magazine size
  for Stoner LAMG (StG 44 is on file at 600 RPM and 30 rounds); and in-game handling comparison for Stoner LAMG and
  StG 44 alongside the Lightweight M4. Pages:
  `/builds/perpetual-motion-never-reload-vanguard-commando-build/`,
  `/builds/involuntary-nap-time-bulwark-juggernaut-build/`,
  `/builds/jackpot-striker-drone-tech-operator-build/`,
  `/builds/lightweight-m4-commando-vanguard-build-tiktokandy/`. Settles it: each missing weapon's card in the
  Build-Making Database, plus in-game handling runs for StG 44 and Stoner LAMG.
- **A creator build for Demolitionist Field Grenadier.** Page: `/class/demolitionist/`. Settles it: a creator video or
  submission showing a full Field Grenadier loadout.

## Events and news

- **When does Arkhane Asylum's Division tabletop RPG ship to backers, and when does it reach shops?** The Kickstarter
  (May 12 to June 3, 2026) is on the pages; no delivery date was public on December 11. Pages:
  `/guides/the-division-books-in-order/`, `/guides/the-division-gift-guide/`.
- **Was the Bighorn weekend's 300,000 headshot goal reached, and did the extra Tactical Augmentation go out?** Page:
  `/news/bighorn-headshot-weekend-event/`.
- **Horde Experiment (live test, December 8 to 23):** which bosses come at which waves, and whether that changes from run
  to run (GGReborn's solo run showed no named boss bar; Afflicted Gamer's solo run, `9RCwrW1yPsA` from 3:49, met Lena
  Kowalski in wave 3, skull and name over her bar, and that is on the page; AgentHuntzman's duo run, `GdBjBArcUNo` at
  28:09, shows a skull-marked level 42 enemy with no readable name in wave 17), why some breaks between waves run 10
  seconds and others about 20 (Afflicted Gamer's longer ones came with a menu open), how Time Spent on the leaderboard
  is counted (top solo clears of all 20 waves read 4 to 5.5 minutes on December 8, where GGReborn's clear took about 17
  minutes of video, and AgentHuntzman's own solo row read 4min 39s at wave 1), what the supply drops hold (his run showed
  a drop marker during wave 5), the arena's name, the start time, and which spray name lands in an inventory (patch
  notes: Checker Pattern; registration page and Help Center: Empty File). Page:
  `/news/horde-experiment-live-test-december-8/`.

## PC and devices

- **Ultrawide monitor support on PC.** The Steam guide's ultrawide Q&A came out on December 9, 2026; no reliable source
  yet. Page: `/guides/division-resurgence-steam-pc-guide/`.
- **Controller details Ubisoft hasn't stated:** whether the Aim Assist switch applies to a controller the way it does to
  touch, whether controller buttons can be remapped on the Controller Mapping tab, whether the PC invert-Y option Ubisoft
  promised on June 5 shipped, and whether the iOS gamepad issue from the May 20 notes is fixed. Settles it: a recording
  of the Controller Mapping and Controller Sensitivity tabs with a pad connected, on a phone and on PC. Page:
  `/guides/division-resurgence-controller-guide/`.
- **A Steam Deck rating or test.** The pages point to Valve's compatibility badge on the Steam page. Pages: the Steam
  guide, device compatibility, the PC emulator comparison.
- **The Xiaomi Pad 8 over a long session:** frame rate in a fight, heat and battery drain. The test video's only frame
  counter is Game Turbo's 60 FPS over the opening cutscene (`jEaExLmkw_M` 0:02). Page:
  `/guides/division-resurgence-xiaomi-pad-8/`. Settles it: a recording with a frame counter on through a fight.

- **The "Center-ADS Release" cover peek:** releasing aim out of cover to peek, with ADS View on Mixed. The guide was built on it until
  December 31, 2026 with no recording and no named source, so the technique, its name and its timing are off the page. Settles it: a
  slowed-down recording of the owner's own peek, or a creator who shows it. Page: `/guides/center-ads-release-cover-peek-guide/`.
- **Crouch Mode under Entering Cover.** The owner's Combat Settings screenshot of May 2026 has it selected, between Auto and a
  greyed-out Custom. The Quick Settings tab shows Manual, Auto and Custom in December (`leZcmMuO5ik` 2:38, `BwUHynx-D_k` 4:55). Is it
  still in Combat Settings, and what does it do? Settles it: a recording of the Combat Settings tab with each option tried near a wall.
  Same page.

## Asked the owner on December 11

- **Whose channel posted `c0ni-iuItU8`** ("Tom Clancy's The Division Resurgence - Focusing on the main and side
  missions")? The player's agent is BluSniper21; the pages cite the video by its title until the channel is known.
  Pages: the endgame tips (On The Radio), the Dark Zone guide (Team Finder), the Run & Gun pass post (US store prices).

## Asked the owner on December 10

- **Which channel posted `oQcXtZj08OM`** ("Tom Clancy's The Division Resurgence farming and a new mission", a duo's
  stream from the week of December 6)? Pages credit it as "a duo's stream" with the link: the mod farming guide, the
  Dark Zone guide, the Weekly Bounties guide, endgame tips, the Ambushed walkthrough, the Run & Gun pass post and the
  Winter Blossom patch notes. Its upload date would date the board and the daily quest numbers too.

## Asked the owner on December 8, still open

- **Target Acquisition's Source list.** The tutorial's blue Military 416 carries it, and the list we have doesn't
  include the 416 (`src/data/roll-exceptions.json`). Settles it: a recording of the talent's Source list. Pages: the
  Target Acquisition talent page and the Military 416 page.
- **Safe codes:** which of the two codes guides give is right for Crate 2 and for Crate 10 (or whether they differ per
  player, like Crate 12), and where Code Clue 08 (the Missing daughter note) really is. Settles it: captures of those
  keypads and clues; the owner was pointed to Shiv's `ljFeKCV0ZII` and GCROCK's `HjXUKlklXNE` for them. Page:
  `/guides/division-resurgence-safe-codes/` (the table says "try both"; the crate map's key reads "Two codes: try both").
