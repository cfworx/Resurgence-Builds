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
  `Adds to ${type} guns, such as the ${guns}. On another gun the roll "didn't bring any benefits and was frustrating," as Ubisoft's ${link(S2P1, 'Season 2 Phase 1 notes')} put it.`;
const oldSkillRoll = (type: string) =>
  `Adds to skill hits that deal ${type} Damage. In GGReborn's Tactical Pharma videos, skill hits took the ${link('/guides/damage-types-color-bar-weakness-guide/', 'damage type of the gun in hand')}.`;

export const attrLeads: Record<string, string> = {
  // Firepower
  'Weapon Critical Hit Chance': `You start at 5%. AgentHuntzman's rule for gun builds: reach 50%, buffs included, before you add crit damage. TikTokAndy's ${link(M4_BUILD, 'Lightweight M4 Commando')} reads 51% on the sheet, about 70% with Scanning Pulse and about 90% with Tactical Link on top.`,
  'Weapon Critical Hit Damage': `Crits start at +50% damage. TikTokAndy runs 143% next to 51% crit chance in the ${link(M4_VIDEO, 'Lightweight M4 video')}.`,
  'Weapon Damage': `TikTokAndy's ${link(M4_BUILD, 'Lightweight M4 Commando')} runs 55%, and TikTokAndy would trade the gun's Headshot Damage roll for more of it.`,
  'All Weapon Damage': `Ubisoft's ${link(S2P1, 'Season 2 Phase 1 notes')} named it as the replacement for damage-type rolls on guns. Guns filmed since then show Weapon Damage.`,
  'Weapon Multi-Shot Chance': `TikTokAndy calls it ${link('https://www.youtube.com/watch?v=6dGaisNKCyE', '"really really good"')} and runs 35% on the ${link(M4_BUILD, 'Lightweight M4 Commando')}. Four pieces of Phalanx Attack give 12 points of that.`,
  'Headshot Damage': `Headshots start at +40% damage. Saiynergy's ${link('/builds/bulwark-breacher-build-saiynergy/', 'Bulwark Breacher')} stacks it for Death From Afar, an OS Protocol that turns part of it into Firepower.`,
  // Toughness
  'Max Health': `Pair it with Armor. With a lot of Health and little Armor, "you will still die very fast," ${link('https://www.youtube.com/watch?v=phHiYGujrRQ', 'AgentHuntzman warns')}.`,
  Armor: `Five stacks of Precise Support II took TikTokAndy's ${link(M4_BUILD, 'Lightweight M4 Commando')} from about 10,000 to about 14,000 Armor.`,
  'Damage Reduction': `The 80% cap came with Ubisoft's ${link('/news/server-hotfix-june-26-2026/', 'June 26, 2026 hotfix')}, and your stats screen may still show more. Put rolls past it into Armor or Max Health.`,
  // Engineering
  'Skill Critical Chance': `You start at 5%. GGReborn's target for ${link('/builds/tactical-pharma-season-2-build-ggreborn/', 'Tactical Pharma')} is about 72 to 80% once Skill Critical Damage is above 200%. Tampishach's ${link('/builds/tech-aegis-engineering-build-tampishach/', 'Tech Aegis')} runs 53%.`,
  'Skill Critical Damage': `Skill crits start at +50% damage. PYM GameCat's ${link('/builds/tactical-pharma-jackpot-mechanical-expert-build-pym-gamecat/', 'Jackpot Tactical Pharma')} reads 184.98% with Lady Death in hand and 213.38% with the First Wave Vector 45 ACP.`,
  'Skill Intensity': `Raises a skill's healing and buffs as well as its damage. TikTokAndy's ${link('/builds/aegis-team-healer-tech-operator-build-tiktokandy/', 'Aegis Team Healer')} has +75% before the guns add theirs.`,
  'Skill Multi-Shot Chance': `On ${link('/builds/tactical-pharma-season-2-build-ggreborn/', 'Tactical Pharma')}, GGReborn gets skill crit chance and crit damage to their targets first. The remaining rolls go here or into Skill Intensity.`,
  'Skill Duration': `A skill that lasts longer than its cooldown is ready again before it ends. On AgentHuntzman's April 2026 sheet, ${link('/guides/hidden-mechanics-explained/#when-should-you-stop-stacking-cooldown-recovery', 'Scanning Pulse')} ran 17.44 seconds on a 14.94 second cooldown.`,
  'Skill Radius': `Our ${link('/builds/noise-complaint-skill-radius-demolitionist-build/', 'Noise Complaint')} build adds up two gear sets and two talents for +93% at full Health.`,
  // Universal
  'Skill Cooldown Recovery': `The minus sign on a card is the cut: -5% means 5% shorter cooldowns. Several sources ${link('/guides/hidden-mechanics-explained/#when-should-you-stop-stacking-cooldown-recovery', 'multiply instead of adding up')}: six rolls worth 21.48% cut 19.63%.`,
  'Received Healing': `Talents, OS Protocols and skill mod combos call it Incoming Healing. In AgentHuntzman's May 2026 test with a medic, heals went from ${link('/guides/division-resurgence-stats-explained/#what-the-less-obvious-ones-mean', 'about 3,400 to about 5,000')}.`,
  'Signature Ability Charge Efficiency': `Fills your signature ability faster: ${link('/class/vanguard/', 'Tactical Link')}, ${link('/class/bulwark/', 'Breach Combo')}, ${link('/class/demolitionist/', 'M32A1 Grenade Launcher')}, ${link('/class/field-medic/', 'Healing Swarm or Oxidizing Swarm')}, ${link('/class/tech-operator/', 'Drone Overload or Defender Drone')}.`,
  // Old damage types
  'Weapon Blast Damage': oldGunRoll('Blast', 'Warlord and Lady Death'),
  'Weapon Piercing Damage': oldGunRoll('Piercing', 'Scorpio and Deadlock'),
  'Weapon Shredding Damage': oldGunRoll('Shredding', 'Strawberry Milkshake'),
  'Skill Blast Damage': oldSkillRoll('Blast'),
  'Skill Piercing Damage': oldSkillRoll('Piercing'),
  'Skill Shredding Damage': oldSkillRoll('Shredding'),
};
