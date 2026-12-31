/**
 * The first lines of each attribute's panel on /database/bonus-attributes/, as HTML: what a player should know that
 * neither the game's text on the card nor the rows under it say. Rolls, mods, sources and builds are computed
 * (bonus-attribute-rolls.json, bonus-attribute-sources.ts, the builds collection), so no list of them belongs here.
 * An attribute without a sourced fact has no entry.
 *
 * Recalibration in Resurgence is a random reroll that costs recalibration manuals, not a Division 2 style transfer,
 * so don't describe donor items or a recalibration library.
 */
const M4_BUILD = '/builds/lightweight-m4-commando-vanguard-build-tiktokandy/';
const M4_VIDEO = 'https://www.youtube.com/watch?v=RYtZyN_0P0Y';
const S2P1 = '/patch-notes/season-2-phase-1-the-call/';
const link = (href: string, text: string) => `<a href="${href}">${text}</a>`;

const oldGunRoll = (type: string, guns: string) =>
  `Only works on ${type} guns like the ${guns}. On anything else it "didn't bring any benefits and was frustrating," so Ubisoft cut it in the ${link(S2P1, 'Season 2 Phase 1 notes')}.`;
const oldSkillRoll = (type: string) =>
  `Only works on skill hits dealing ${type} Damage. In GGReborn's Tactical Pharma videos, skills took the ${link('/guides/damage-types-color-bar-weakness-guide/', 'damage type of the gun in hand')}.`;

export const attrLeads: Record<string, string> = {
  // Firepower
  'Weapon Critical Hit Chance': `You start at 5%. AgentHuntzman recommends hitting 50% with buffs before stacking crit damage. TikTokAndy's ${link(M4_BUILD, 'Lightweight M4 Commando')} reads 51% on the sheet, about 70% with Scanning Pulse, and about 90% with Tactical Link too.`,
  'Weapon Critical Hit Damage': `Base crits add +50% damage. In his ${link(M4_VIDEO, 'Lightweight M4 video')}, TikTokAndy runs 143% next to 51% crit chance.`,
  'Weapon Damage': `TikTokAndy runs 55% on his ${link(M4_BUILD, 'Lightweight M4 Commando')}. He'd swap the gun's Headshot Damage roll for more of it.`,
  'All Weapon Damage': `Ubisoft's ${link(S2P1, 'Season 2 Phase 1 notes')} named this to replace damage-type rolls on guns. Guns filmed since then show Weapon Damage instead.`,
  'Weapon Multi-Shot Chance': `TikTokAndy calls it ${link('https://www.youtube.com/watch?v=6dGaisNKCyE', '"really really good"')} and runs 35% on his ${link(M4_BUILD, 'Lightweight M4 Commando')}. Four pieces of Phalanx Attack supply 12 points of that.`,
  'Headshot Damage': `Headshots start at +40% damage. Saiynergy's ${link('/builds/bulwark-breacher-build-saiynergy/', 'Bulwark Breacher')} stacks it to feed Death From Afar, an OS Protocol that turns part of it into Firepower.`,
  // Toughness
  'Max Health': `Pair it with Armor. Low Armor means "you will still die very fast" no matter your Health, as ${link('https://www.youtube.com/watch?v=phHiYGujrRQ', 'AgentHuntzman warns')}.`,
  Armor: `On TikTokAndy's ${link(M4_BUILD, 'Lightweight M4 Commando')}, five stacks of Precise Support II lifted his Armor from about 10,000 to about 14,000.`,
  'Damage Reduction': `Bonuses ${link('/guides/division-resurgence-stats-explained/#health-armor-and-the-80-cap', 'multiply instead of adding up')}, so two 5% sources give you 9.75%. Ubisoft capped the total at 80% in the ${link('/news/server-hotfix-june-26-2026/', 'June 26, 2026 hotfix')} even if your sheet reads higher, so put extra rolls into Armor or Max Health.`,
  // Engineering
  'Skill Critical Chance': `You start at 5%. On ${link('/builds/tactical-pharma-season-2-build-ggreborn/', 'Tactical Pharma')}, GGReborn targets about 72 to 80% once Skill Critical Damage passes 200%. Tampishach runs 53% on ${link('/builds/tech-aegis-engineering-build-tampishach/', 'Tech Aegis')}.`,
  'Skill Critical Damage': `Skill crits start at +50% damage. PYM GameCat's ${link('/builds/tactical-pharma-jackpot-mechanical-expert-build-pym-gamecat/', 'Jackpot Tactical Pharma')} reads 184.98% holding Lady Death and 213.38% with the First Wave Vector 45 ACP.`,
  'Skill Intensity': `Boosts healing and buffs along with skill damage. TikTokAndy's ${link('/builds/aegis-team-healer-tech-operator-build-tiktokandy/', 'Aegis Team Healer')} hits +75% before his guns count.`,
  'Skill Multi-Shot Chance': `On ${link('/builds/tactical-pharma-season-2-build-ggreborn/', 'Tactical Pharma')}, GGReborn hits his skill crit chance and crit damage targets first. Leftover rolls go here or into Skill Intensity.`,
  'Skill Duration': `Once a skill outlasts its cooldown, you get nonstop uptime. On AgentHuntzman's April 2026 sheet, ${link('/guides/hidden-mechanics-explained/#when-should-you-stop-stacking-cooldown-recovery', 'Scanning Pulse')} lasted 17.44 seconds on a 14.94 second cooldown.`,
  'Skill Radius': `Our ${link('/builds/noise-complaint-skill-radius-demolitionist-build/', 'Noise Complaint')} build stacks two gear sets and two talents for +93% at full Health.`,
  // Universal
  'Skill Cooldown Recovery': `The minus sign on cards is good: -5% means 5% shorter cooldowns. Sources ${link('/guides/hidden-mechanics-explained/#when-should-you-stop-stacking-cooldown-recovery', 'multiply instead of adding up')}, so six rolls worth 21.48% actually cut 19.63%.`,
  'Received Healing': `Talents, OS Protocols and skill mod combos call it Incoming Healing. In AgentHuntzman's May 2026 medic test, heals jumped from ${link('/guides/division-resurgence-stats-explained/#what-the-less-obvious-ones-mean', 'about 3,400 to about 5,000')}.`,
  'Signature Ability Charge Efficiency': `Recharges your signature ability faster: ${link('/class/vanguard/', 'Tactical Link')}, ${link('/class/bulwark/', 'Breach Combo')}, ${link('/class/demolitionist/', 'M32A1 Grenade Launcher')}, ${link('/class/field-medic/', 'Healing Swarm or Oxidizing Swarm')}, and ${link('/class/tech-operator/', 'Drone Overload or Defender Drone')}.`,
  // Old damage types
  'Weapon Blast Damage': oldGunRoll('Blast', 'Warlord and Lady Death'),
  'Weapon Piercing Damage': oldGunRoll('Piercing', 'Scorpio and Deadlock'),
  'Weapon Shredding Damage': oldGunRoll('Shredding', 'Strawberry Milkshake'),
  'Skill Blast Damage': oldSkillRoll('Blast'),
  'Skill Piercing Damage': oldSkillRoll('Piercing'),
  'Skill Shredding Damage': oldSkillRoll('Shredding'),
};
