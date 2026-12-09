# In-game screenshots for posts

Every post image is an in-game picture (CLAUDE.md). This folder is where they are made.

- `masters/<folder>/<name>.webp`: the full-size pictures, one per post. `<folder>` is where the site copies go
  (`builds`, `guides`, `news`, `patch-notes`). Owner screenshots go straight in here; frames cut from our recordings are
  written here by `make_hero.py`.
- `heroes.json`: every frame cut from a recording: which video and second, the crop, extra HUD boxes to clear, the title
  and subtitle drawn on it, and word swaps on signs. Rerunning `make_hero.py` rebuilds them exactly, as long as the
  recordings are in the session uploads (they are too big for the repo; the video name and second find the shot again).
- `make_hero.py`: cuts a frame, clears the HUD (the floating health bar is found by its exact orange; other pieces are
  listed as boxes), fills the gaps from nearby frames or the surrounding texture, crops to 1600 x 840, and can draw the
  title in the site's guide style or swap a word on a poster (`"word"`, used for "Stop the spread of bugs"). A marker
  pinned to a place in the world (an objective marker floating in front of a trailer) hides the same scenery in every
  nearby frame, so it is filled from a moment later in the recording, lined up on the scenery around it (`"warp"`),
  and the thin line under it is blended across (`"bridge"`); both were added for the Noise Complaint build.
- `ai-images-to-replace.md`: the AI images still on the site.
- `icons/`: small pictures cut from owner screenshots for the build pages, where the game database has no icon of
  its own (the Shotgun Extended Magazine mod, from GGReborn's October 31 video). The source card is kept here; the
  icon itself is in `public/images/builds/`.

After adding or changing a master, run `node scripts/build-post-images.mjs`. It writes 480, 800, 1200 and 1600 px copies
to `public/images/<folder>/` and their sizes to `src/data/post-images.json`; posts point `featuredImage` at the 1200 px
copy, and the cards and post pages add `srcset`/`sizes` from the manifest. Use a new master file name for a changed
picture: `/images/*` is cached for 30 days.

Build loadout screenshots from creators' YouTube videos are captured by the owner (we can't download YouTube); ask for
the link and timestamp.

## Frames cut from video files the owner sends

When the owner sends a creator's video as a file, frames can be cut from it directly. They go into `masters/` like any
other picture. What was done to each, so it can be redone:

| Master | Video file | Where in it | What was done |
|---|---|---|---|
| `builds/division-resurgence-triple-threat-aegis-hybrid-build-demo2x-loadout` | `qFG1it9DFBA` | 10:38.8 | Black side bars cropped (x 134 to 1786 of 1920). The screen recorder's grey touch dot (centre 960, 392, radius 20) painted out with OpenCV inpainting; nothing else changed. |
| `builds/division-resurgence-demo2x-hazardous-area-combat-enhancer-teamfight-sets` | `qFG1it9DFBA` | 10:49.3, 10:55.5 and 11:02.7 | The "Combo Set Bonus" block of three skill cards, stacked. Each is from the last frame before the video's red circle is drawn over it. The touch dot is left in. |
| `builds/division-resurgence-unflinching-bulwark-build-tiktokandy-loadout`, `builds/division-resurgence-tiktokandy-big-drum-unflinching-ii-card` | `4GoB017732U` | see the build page's commit | Cropped to the game screen (no webcam). |
| `guides/division-resurgence-stats-sheet-double-barrel-in-hand`, `guides/division-resurgence-stats-sheet-vector-in-hand` | `RVgOTMB4B8o` | see the stats guide's commit | Cropped to the stats panel. |
| `guides/division-resurgence-precious-cargo-four-bosses` | `niOtrLdkPrI` | 10:56 | Cropped to the objective tracker. |
| `guides/division-resurgence-echo-locations-echo-hologram` | `8tbQ7WIrXu8` | 0:30 | Cropped above the subtitles and the Skip button; the recorder's touch dot painted out. Creator not credited (owner's request). |
| `guides/division-resurgence-echo-locations-collectibles-screen` | `8tbQ7WIrXu8` | 0:17 | Full frame; mouse cursor painted out. |
| `guides/division-resurgence-shd-crate-locations-in-game-map` | `LH_49KKa_eg` | 0:06 | Cropped to the map (no tabs, no filter column); cursor and touch dot painted out. |
| `guides/division-resurgence-collectibles-guide-mysteries-screen` | `VOZD9huBi2c` | 1:30.5 | Full frame; mouse cursor painted out. |
| `guides/division-resurgence-collectibles-guide-tracked-artifact-map` | `VOZD9huBi2c` | 0:00.5 | Cropped below the tabs and left of the filter column; touch dot and cursor painted out. |
| `news/division-resurgence-winter-update-snowy-street-christmas-tree` | `8tbQ7WIrXu8` | 0:44 | Cropped below the Skip button and above the speaker label; the recorder's touch dot painted out. Creator not credited (owner's request). |
| `news/division-resurgence-season-2-trailer-three-agents-street` | `LsL2vqPnIac` (Ubisoft's Season 2 Phase 1 launch trailer) | 0:29 | Full frame, no text. Was the Deadlock post's featured image until December 1, 2026; not used on a page now. |
| `news/division-resurgence-season-2-trailer-agent-gramophone-echo` | `LsL2vqPnIac` | 0:20 | Full frame, no text. Not used on a page yet. |
| `news/division-resurgence-season-2-trailer-squad-ruined-street` | `LsL2vqPnIac` | 2:21.1 | Full frame, before the logo appears. Not used on a page yet. |
| `news/division-resurgence-deadlock-season-2-pass-card` | `LsL2vqPnIac` | 2:32 | Cropped to the three pass columns of the closing card. |
| `guides/division-resurgence-weekly-bounty-target-instance-gearhead` | `2x8dTe9CeMw` | 0:00.5 | Cropped to the Target Instance card. Endgame tips, Weekly Bounties. |
| `news/division-resurgence-winter-blossom-classified-ops-operations-screen` | Steam announcement image (Ubisoft, November 30, 2026) | | In-game Operations screen, uncropped. Was the Winter Blossom post's picture until December 1, 2026; not used on a page now. |
| `news/division-resurgence-winter-blossom-dark-zone-pve-agents-snow` | `WtdLpIB02Xc` (Ubisoft's Winter Showcase 2026) | 3:12.5 | Made with `make_hero.py` (heroes.json): the Dark Zone PvE trailer is letterboxed, so the crop starts below the top bar (x 180, y 128, 1569 wide). No title. Featured image of the Winter Blossom post since December 1, 2026. |
| `news/division-resurgence-winter-blossom-operations-six-passes` | `WtdLpIB02Xc` | 7:06 | Operations screen (Run & Gun, Ops 5, Ops 4), cropped 36 px top and bottom to 1920 x 1008, resized to 1600 x 840. Winter Blossom post, passes section (its featured image for a few hours on December 1). |
| `news/division-resurgence-winter-blossom-activities-playlist-dark-zone-pve` | `WtdLpIB02Xc` | 4:03.5 | Activities Playlist, full frame. Winter Blossom post. |
| `news/division-resurgence-winter-blossom-main-mission-playlist-heroic` | `WtdLpIB02Xc` | 9:03.5 | Main Mission Playlist lobby cropped to the modifiers and the Heroic card (x 0 to 1310, y 130 to 940), which leaves out the team panel with a player name. Winter Blossom post. |
| `news/division-resurgence-winter-blossom-horde-experiment-enemy-wave` | `WtdLpIB02Xc` | 10:16 | Horde Experiment early gameplay footage (Enemy wave 1/20), full frame with Ubisoft's caption. Winter Blossom post. |
| `news/division-resurgence-horde-experiment-december-8-sandbag-line` | `WtdLpIB02Xc` | 12:04.4 | The showcase recap's "DECEMBER 8" card over an agent at a sandbag line (from `library/winter-blossom-2026/december-8-card.webp`). Horde Experiment post, featured. |
| `news/division-resurgence-horde-experiment-wave-2-smoke-fight` | `WtdLpIB02Xc` | 10:22.9 | Horde early footage, Enemy wave 2/20, level 42 enemies in smoke (from `library/winter-blossom-2026/horde-experiment-early-footage-fight.webp`). Horde Experiment post. |
| `news/division-resurgence-winter-blossom-inventory-300-equipment-700-mods` | `WtdLpIB02Xc` | 7:40.2 | Inventory tabs after the count-up, cropped to x 600 to 1900, y 40 to 400. Inventory expansion post. |
| `news/division-resurgence-deadlock-reload-rate-of-fire-talent` | `WtdLpIB02Xc` | 5:00.5 | Deadlock reload with Ubisoft's talent caption, cropped to 1920 x 1008 (y 72 to 1080), resized to 1600 x 840. Featured image of the Deadlock post. |
| `patch-notes/division-resurgence-winter-blossom-patch-notes-deadlock-times-square` | `WtdLpIB02Xc` (frame library, `run-and-gun-agent-firing-deadlock.webp`) | 5:09.0 | Library frame center-cropped to 1920 x 1008 and resized to 1600 x 840. No title. Featured image of the Winter Blossom patch notes. |
| `news/division-resurgence-deadlock-rate-of-fire-24-percent` | `WtdLpIB02Xc` | 5:03.6 | Rate of fire +24% counter, full frame. Deadlock post. |
| `news/division-resurgence-run-and-gun-pass-levels-1-5` | `lWwdf2h7ovg` (Afflicted Gamer, Run & Gun review, December 1, 2026) | 1:32 | Ops 6 Run and Gun pass screen, full frame, resized to 1600 x 900. Featured image of the Run & Gun pass rewards post. |
| `news/division-resurgence-run-and-gun-deadlock-smg-card` | `lWwdf2h7ovg` | 0:46.9 | Deadlock's inventory card and weapon list, cropped to x 600 to 1760, y 140 to 1060, which leaves out the player name on the left. Run & Gun pass rewards post and the Deadlock post. |
| `news/division-resurgence-run-and-gun-upgrade-pass-600-1200` | `lWwdf2h7ovg` | 6:36 | Upgrade Pass screen (600 and 1,200 Premium Credits), full frame, resized to 1600 x 900. Run & Gun pass rewards post. |
| `guides/division-resurgence-ambushed-mission-engineer-moss-workshop` | `2vph3yoXPsA` (Afflicted Gamer, NEW MISSION "AMBUSHED", December 1, 2026) | 2:58 | Made with `make_hero.py` (heroes.json): cutscene of Engineer Moss, crop x 180, y 0, 1580 wide (leaves out the subtitles), the recorder's grey touch dot and the Skip label blended out, title "Ambushed" and subtitle. Featured image of the Ambushed walkthrough. |
| `guides/division-resurgence-ambushed-investigations-mission-log` | `QLWySdpVDe0` (GGReborn, The WINTER BLOSSOM Update is Here, December 2, 2026) | 0:33.9 | The Investigations entry in the mission log, cropped to x 90 to 1850, y 40 to 790 (leaves out his logo), resized to 1600 wide. Ambushed walkthrough. |
| `guides/division-resurgence-ambushed-trust-draper-choice` | `2vph3yoXPsA` | 10:26.8 | The Trust Draper / Don't trust Draper choice, cropped to x 0 to 1880 (leaves out the touch dot), resized to 1600 wide. Ambushed walkthrough. |
| `guides/division-resurgence-ambushed-mission-lobby` | `2vph3yoXPsA` | 12:47.7 | The Ambushed lobby, full frame, resized to 1600 x 900. Ambushed walkthrough. |
| `guides/division-resurgence-ambushed-spring-blossom-supply-crates` | `2vph3yoXPsA` | 14:22.2 | Supply crates for Spring Blossom Settlement and the first ECHO, cropped to y 0 to 915 (leaves out the chat with player names), resized to 1600 wide. Ambushed walkthrough. |
| `guides/division-resurgence-ambushed-agent-kelly-mantis` | `2vph3yoXPsA` | 15:56.9 | Cutscene: Agent Kelly with Mantis and a helmeted agent, cropped to x 0 to 1708 (leaves out Skip), resized to 1600 wide. Ambushed walkthrough, spoiler section. |
| `guides/division-resurgence-ambushed-chimera-emp-fight` | `2vph3yoXPsA` | 23:15.0 | The fight under the FIELD HOSPITAL banner with Chimera's line, cropped to y 0 to 915 (leaves out the chat with player names), resized to 1600 wide. Ambushed walkthrough. |
| `news/division-resurgence-deadlock-incessant-chatter-talents` | `2vph3yoXPsA` | 0:24.0 | Deadlock's talent list on its inventory card (Level 20), cropped to x 600 to 1165, y 150 to 930, which leaves out the player name. Deadlock post. |
| `guides/division-resurgence-deadlock-level-20-weapon-attributes` | `2vph3yoXPsA` | 0:26.4 | The lower half of the same card (rolled talents and weapon attributes), same crop. Exotic weapons list. |

| `guides/division-resurgence-weekly-bounties-frag-man-burning-street` | `1btCgxIIlrY` (PYM GameCat, Weekly Bounties Week 2 Boss #2, Take down Frag Man, the file the owner sent on December 9, 2026; 1920 x 1080, 60 fps) | 2:54.6 | Made with `make_hero.py` (heroes.json): the burning overturned car after the Frag Man fight, crop x 410, y 100, 1136 wide (above the health bar), the white reticle cleared, title "Weekly Bounties" and subtitle on the right, below the OPEN 24 HRS sign. Featured image of the Weekly Bounties guide. |
| `guides/division-resurgence-weekly-bounties-main-target-reveal-board` | `6XuYKLji07Y` (AbahKucingT, Explosive weekly bounty, Week 49 2026, December 3, 2026; 1920 x 1080, 60 fps) | 0:03.2 | The board with three targets ELIMINATED (Gearhead with Claim) and the Main Target at 3/3 with Reveal. Cropped to y 30 to 1045 (leaves out the recorder's 60 FPS counter), resized to 1600 wide; the mouse cursor on the Reveal button covered with a strip from the same rows. Weekly Bounties guide. |
| `guides/division-resurgence-weekly-bounties-frag-man-target-instance` | `1btCgxIIlrY` | 0:00.5 | Frag Man's Target Instance card (Blast and Shredding, Solo, Normal, 4 d 20 h), cropped to the card (x 288 to 1626, y 138 to 940); the mouse cursor right of Start covered with the area below it. Weekly Bounties guide. |
| `guides/division-resurgence-weekly-bounties-ziegler-main-target-hard` | `6XuYKLji07Y` | 0:07.0 | Ziegler's Main Target card (Co-op, Shredding only, Hard, 2 d 22 h), cropped to the card (x 288 to 1626, y 140 to 940); the cursor under Start covered with the same rows to its left. Weekly Bounties guide. |
| `guides/division-resurgence-weekly-bounties-frag-man-mission-completed` | `1btCgxIIlrY` | 3:03.2 | Mission Completed, Take down Frag Man, Normal, 02:51: 80 Pass XP, three level 40 T0 items, OS Protocol, materials. Full frame, resized to 1600 x 900. Weekly Bounties guide. |
| `guides/division-resurgence-weekly-bounties-ziegler-main-target-rewards-obtained` | `6XuYKLji07Y` | 3:40.7 | The Obtained screen from claiming the Main Target: 80 Pass XP, 10000 credits, the gold Surgical Engineering OS Protocol, a gold T1 rifle and purple T1 items, cropped to x 80 to 1850, y 372 to 1000 (leaves out the Obtained banner), resized to 1600 wide; the mouse cursor on the gold tile covered with the area below it. Weekly Bounties guide. |
| `guides/division-resurgence-condemned-subway-station-heroic-nest-card` | `1yP9iVtBFP8` (PYM GameCat, High-End Mods Farming Location Condemned Subway Station, the file the owner sent on December 9, 2026; 1920 x 1080, 60 fps) | 0:00.0 | The nest's card (Heroic, Requires Level 30, 15.7k recommended, Disappears in 20h 30m) beside its sign at the subway entrance. Full frame, resized to 1600 x 900. Mod farming guide. |
| `guides/division-resurgence-condemned-subway-station-nest-cleared-rewards` | `1yP9iVtBFP8` | 2:02.3 | Nest Cleared, Heroic, 01:49: 130 Pass XP, gold T1 gear, gold weapon mods, Field Proficiency +30724. Full frame, resized to 1600 x 900. Mod farming guide. |
| `guides/division-resurgence-mobile-settings-quick-settings` | `leZcmMuO5ik` (TikTokAndy, BEST 2-Finger Mobile Settings, December 5, 2026; 1280 x 720) | 2:38 | Quick Settings tab, cropped to x 370 to 1250, y 0 to 455 (leaves out his facecam), upscaled to 1200 wide. Featured image of the mobile settings guide. |
| `guides/division-resurgence-mobile-settings-touchscreen-sensitivity` | `leZcmMuO5ik` | 29:02 | Touchscreen Sensitivity tab, same crop. Mobile settings guide. |
| `guides/division-resurgence-mobile-settings-auto-ads-custom` | `leZcmMuO5ik` | 16:30 | Weapon Settings, Auto-ADS on Custom, same crop. Mobile settings guide. |
| `guides/division-resurgence-mobile-settings-control-mode` | `leZcmMuO5ik` | 22:45 | Control Mode screen, same crop. Mobile settings guide. |
| `guides/division-resurgence-mobile-settings-graphics-fov-75` | `leZcmMuO5ik` | 34:06 | Graphics Settings, advanced options, same crop. Mobile settings guide. |
| `guides/division-resurgence-controller-default-button-map` | `leZcmMuO5ik` | 31:55 | Controller Mapping tab, same crop (the bottom of the tab was cut off). Was the controller guide's picture until December 8, 2026; replaced by `...-controller-mapping-tab-full-layout` and deleted. |
| `guides/division-resurgence-main-mission-playlist-heroic-three-modifiers` | `27seef0kHoc` (GGReborn, Highest Modifier Playlist, December 7, 2026; 1920 x 1080) | 0:02 | The Playlist lobby on Heroic: Headache, Undecided, Calculated, 3 Modifiers selected, Daily and Key Rewards. Cropped to x 60 to 1372 so the Team members row (player name) and the channel mark are out. Main Mission Playlist guide, featured. |
| `guides/division-resurgence-main-mission-playlist-heroic-rewards-chinatown` | `27seef0kHoc` | 10:16 | Mission Completed, Chinatown Rescue, Heroic, 09:54: 250 Pass XP, T2 assault rifle, T2 and T1 body armor, mask, holster, knee pads. Main Mission Playlist guide. |
| `guides/division-resurgence-main-mission-playlist-targeted-loot-picker` | `QLWySdpVDe0` (GGReborn, December 2, 2026) | 4:22 | The Targeted Loot picker with Light Machine Gun chosen (from `library/winter-blossom-live-2026-12/main-mission-playlist-targeted-loot-lmg.webp`). Main Mission Playlist guide. |
| `builds/division-resurgence-demolitionist-jackpot-build-ggreborn-loadout-screen` | `ReacXkcaPRI` (GGReborn, Demolitionist Made Legendary Even Easier!, December 8, 2026; 1920 x 1080) | 0:06.3 | His loadout screen before the subtitles start, cropped to x 332 to 1836, y 150 to 940 (leaves out his name plate and stats on the left and his logo), resized to 1600 x 840. Featured image of the Demolitionist Jackpot build. |
| `builds/division-resurgence-demolitionist-jackpot-build-two-million-hit-kowalski` | `ReacXkcaPRI` | 8:02.9 | The 2092864 and 554693 damage numbers on Lena Kowalski, cropped to x 640 to 1560, y 330 to 800 (leaves out the team list and his logo), upscaled to 1200 wide. Demolitionist Jackpot build. |
| `builds/division-resurgence-demolitionist-jackpot-build-legendary-water-is-life-rewards` | `ReacXkcaPRI` | 10:50.9 | Mission Completed, Water is Life, Legendary, 10:58: 300 Pass XP and five level 40 T2 cards, cropped to x 150 to 1790, y 160 to 800 (leaves out his logo), resized to 1600 wide. Demolitionist Jackpot build. |
| `guides/division-resurgence-controller-mapping-tab-full-layout` | `BwUHynx-D_k` (TeleKey, This is Disappointing, PC client, the file the owner sent on December 8, 2026; 1920 x 1080) | 5:04 | The whole Controller Mapping tab. Every frame of this video has the creator's TV-head avatar at the bottom left (about x 160 to 410, y 775 to 1080) and a small white dot at (587, 1050); crops start right of or above them. Here: x 418 to 1908, y 108 to 1032. Controller guide. |
| `guides/division-resurgence-pc-keyboard-mouse-mapping-default-keys` | `BwUHynx-D_k` | 5:06 | The Keyboard + mouse Mapping tab at the top of its list, same crop. The mouse cursor (near Aim/ADS) is covered with a strip copied from the same rows beside it. PC and Steam guide. |
| `guides/division-resurgence-upgrade-station-recalibration-character-level-20` | `BwUHynx-D_k` | 11:36 | The Upgrade Station: Recalibration locked until Character Level 20, and the Upgrade card. Cropped to x 425 to 1905, y 20 to 1040. Beginner guide, recalibration. |
| `guides/division-resurgence-beginner-military-416-blueprint-target-acquisition` | `BwUHynx-D_k` | 13:01 | The tutorial's blue Military 416 on its Blueprint screen (Level 2, Target Acquisition). Cropped to x 362 to 1900, y 20 to 800; mouse cursor painted out with OpenCV inpainting. Beginner guide, the first hour. |
| `guides/division-resurgence-events-center-an-agents-journey` | `BwUHynx-D_k` | 8:45 | The Events Center on a new account, An Agent's Journey. Full width, y 0 to 762 (above the avatar). Beginner guide, events. |
| `guides/division-resurgence-safe-codes-crate-map-numbered` | the game's map (`public/images/map/manhattan-base.jpg`) | | Drawn by `research/screenshots/make_crate_map.py` from `src/data/pois.json`: the 21 encrypted crates numbered (orange one code for everyone, blue per player, grey not verified) with the safe houses, the settlement and the Base of Operations labeled. Rerun it when the crate list changes. Safe codes guide. |
| `guides/division-resurgence-safe-codes-map-base-of-operations`, `...-map-clinton-autumns-hope`, `...-map-dantes-run-kerman-spring-blossom`, `...-map-times-square-the-cavern` | the game's map | | The same script's four close-ups (crates 14 to 20; 1 to 5; 6, 8, 9, 11, 13; 7, 10, 12), with markers and names big enough to read at phone width. Safe codes guide, one per area. |
| `guides/division-resurgence-safe-codes-artifact-pickup-go-to-database` | `VOZD9huBi2c` | 0:45.6 | The artifact pickup card (Handmade dreamcatcher, Hudson Yards) with Go to the Database and Confirm, and the pickup loot lines; bottom 40 px cropped, the recorder's touch dot painted out. Creator not credited (owner's request). Safe codes guide. |

| `guides/division-resurgence-dark-zone-pve-q-building-heroic-landmark-card` | `ULxlEkIjGog` (AgentHuntzman, The Dark Zone Explained, The Ultimate PvE Guide, the file the owner sent on December 9, 2026; 1864 x 864) | 1:17 | The Q Building - Heroic landmark card on the Dark Zone PvE map, cropped to x 0 to 720, y 40 to 830 (leaves out the burned-in word caption in the middle of the frame and a touch dot). The game draws the top of the title under the currency row at this aspect ratio. Dark Zone guide. |
| `guides/division-resurgence-dark-zone-extraction-zone-map-card` | `ULxlEkIjGog` | 8:46.6 | Extraction Zone H selected on the Dark Zone map with the game's extraction text, cropped to x 0 to 860, y 40 to 864 (leaves out the caption and a touch dot). Dark Zone guide. |
| `news/division-resurgence-horde-experiment-rooftop-wave-5-supply-drop` | `vREAvDC3gWc` (GGReborn, Horde Experiment Is HERE!, December 8, 2026; 1920 x 872) | 3:06.5 | Enemy wave 5/20 on the rooftop with an orange drop marker coming down, cropped to x 150 to 1920 (leaves out his logo), resized to 1600 wide. Horde Experiment post. |
| `news/division-resurgence-horde-experiment-mission-completed-placeholder` | `vREAvDC3gWc` | 17:24.6 | The end screen after wave 20 (Experimental SHD simulation program, TEXT NOT FOUND, -29945599:39, no rewards, Field Proficiency +5520), same crop. Horde Experiment post. |
| `builds/division-resurgence-demolitionist-jackpot-build-second-legendary-run-eight-t2` | `GPaqzlyVOyk` (GGReborn, DEMOLITIONIST Duo Legendary, December 9, 2026; 1920 x 866) | 11:30.7 | Mission Completed, Water is Life, Legendary, 12:02: 300 Pass XP and eight level 40 T2 cards, two with the Fire Cycle emblem. Cropped to x 120 to 1720, y 30 to 730 (leaves out his logo). Demolitionist Jackpot build. |
Frames saved for later posts, not on any page yet, are in `library/` with their own index (`library/README.md`). They stay out
of `masters/` until a post uses them, so they cost the site nothing.

Rules for these: never a frame with another player's name readable in it (crop it out or pick another frame), never a
creator's logo, webcam or caption, and never paint a logo or watermark out: pick a clean frame or skip the picture.
