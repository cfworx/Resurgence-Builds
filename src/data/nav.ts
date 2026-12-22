// The site menu: Header.astro draws it (desktop bar and phone menu) and src/pages/api/search.json.ts reads it, so every
// page in the menu can be found in the site search under the name the menu gives it.
// mobileOnly: in the phone menu only (the logo is the way home on desktop, where the bar is tight).
// exact: a hub link inside a dropdown that is only "current" on the hub itself, not on every page under it.
export type NavChild = { label: string; href: string; exact?: boolean };
export type NavItem = { label: string; href: string; short?: string; mobileOnly?: boolean; children?: NavChild[] };
export const navItems: NavItem[] = [
  { label: 'Home', href: '/', mobileOnly: true },
  { 
    label: 'Tier Lists', 
    href: '#',
    children: [
      { label: 'Build Tier List', href: '/tier-list/' },
      { label: 'Class Tier List', href: '/tier-list/classes/' },
      { label: 'OS Protocol Tier List', href: '/tier-list/os-protocols/' },
    ]
  },
  { label: 'Builds', href: '/builds/' },
  {
    label: 'Guides',
    href: '#',
    children: [
      { label: 'All Guides', href: '/guides/', exact: true },
      { label: 'Redeem Codes', href: '/guides/division-resurgence-codes/' },
      { label: 'Safe Codes', href: '/guides/division-resurgence-safe-codes/' },
      { label: "Beginner's Guide", href: '/guides/division-resurgence-beginner-guide/' },
      { label: 'Endgame Tips', href: '/guides/division-resurgence-endgame-tips/' },
      { label: 'Which Class to Pick', href: '/guides/which-specialization-to-pick/' },
    ]
  },
  {
    label: 'Gear',
    href: '#',
    children: [
      { label: 'Controllers for Resurgence', href: '/guides/division-resurgence-controller-guide/' },
      { label: 'Gear and Book Reviews', href: '/reviews/' },
      { label: 'Gift Guide', href: '/guides/the-division-gift-guide/' },
      { label: 'The Division Books in Order', href: '/guides/the-division-books-in-order/' },
    ]
  },
  { label: 'Build Planner', href: '/builder/' },
  // short: a shorter label for the desktop bar, if an item ever needs one to keep the bar on one line. "Interactive
  // Map" fits in full since Home moved to the phone menu (November 26, 2026), so both menus use the same name.
  { label: 'Interactive Map', href: '/division-resurgence-interactive-map/' },
  { label: 'News', href: '/news/' },
  { label: 'Patch Notes', href: '/patch-notes/' },
  { 
    label: 'Database', 
    href: '#',
    children: [
      { label: 'Database Home', href: '/database/', exact: true },
      { label: 'OS Protocols', href: '/database/os-protocols/' },
      { label: 'Exotic Weapons', href: '/database/exotic-weapons/' },
      { label: 'Skill Mod Combos', href: '/database/skill-mod-combos/' },
      { label: 'Weapon Talents', href: '/database/weapon-talents/' },
      { label: 'Gear Set Effects', href: '/database/gear-set-effects/' },
      { label: 'Body Armor Talents', href: '/database/body-armor-talents/' },
      { label: 'Backpack Talents', href: '/database/backpack-talents/' },
      { label: 'Weapon/Gear Bonus Attributes', href: '/database/bonus-attributes/' },
      { label: 'Weapons', href: '/database/weapons/' },
      { label: 'Official Drop Rates', href: '/database/drop-rates/' },
    ]
  },
];
