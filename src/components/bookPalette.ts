import type { BookTheme } from '../types';

export interface PublishingClothSpec {
  /** Primary cloth binding pigment */
  cloth: string;
  /** Deeper spine shadow tone */
  clothDark: string;
  /** Foil / ink text on cloth */
  ink: string;
  /** Foil / geometric cover accent */
  foil: string;
  /** Soft ambient gallery glow tint (Stripe Press effect) */
  ambient: string;
  /** Silk ribbon bookmark color inside open book */
  ribbon: string;
}

/**
 * Curated fine-press cloth & ink palette inspired by Stripe Press,
 * Penguin Clothbound Classics, and Swiss architectural monographs.
 */
export const PUBLISHING_PALETTE: Record<BookTheme, PublishingClothSpec> = {
  // Milestone I — Mineral Blues, Stone & Prussian Ink
  navy: {
    cloth: '#1B2D45',
    clothDark: '#121F30',
    ink: '#F4EFE4',
    foil: '#D8B572',
    ambient: 'rgba(42, 78, 128, 0.16)',
    ribbon: '#9E3B33',
  },
  slate: {
    cloth: '#34424E',
    clothDark: '#242F38',
    ink: '#F2EDE3',
    foil: '#DEC288',
    ambient: 'rgba(78, 102, 122, 0.15)',
    ribbon: '#B8893D',
  },
  petrol: {
    cloth: '#1B434D',
    clothDark: '#112E36',
    ink: '#F4EFE5',
    foil: '#DFC184',
    ambient: 'rgba(34, 102, 118, 0.16)',
    ribbon: '#C4683B',
  },
  indigo: {
    cloth: '#262F52',
    clothDark: '#19203A',
    ink: '#F6F0E4',
    foil: '#E4C585',
    ambient: 'rgba(62, 78, 138, 0.16)',
    ribbon: '#B98C43',
  },
  oxford: {
    cloth: '#182436',
    clothDark: '#0F1824',
    ink: '#F5EFE2',
    foil: '#E3BE72',
    ambient: 'rgba(36, 58, 92, 0.18)',
    ribbon: '#A83F36',
  },
  prussian: {
    cloth: '#214563',
    clothDark: '#163046',
    ink: '#F5EFE4',
    foil: '#E4C480',
    ambient: 'rgba(45, 98, 142, 0.16)',
    ribbon: '#C08E3E',
  },

  // Milestone II — Viridian, Botanical Pine, Sage & Ochre
  emerald: {
    cloth: '#1C4A3B',
    clothDark: '#123328',
    ink: '#F5F0E4',
    foil: '#E2C37E',
    ambient: 'rgba(38, 112, 88, 0.16)',
    ribbon: '#B54738',
  },
  forest: {
    cloth: '#2D4A35',
    clothDark: '#1F3424',
    ink: '#F4EFE3',
    foil: '#DFBE79',
    ambient: 'rgba(58, 102, 68, 0.15)',
    ribbon: '#B98B3E',
  },
  teal: {
    cloth: '#154B4E',
    clothDark: '#0D3336',
    ink: '#F5F1E6',
    foil: '#E7C882',
    ambient: 'rgba(28, 118, 122, 0.17)',
    ribbon: '#C7693E',
  },
  pine: {
    cloth: '#1F3A32',
    clothDark: '#142621',
    ink: '#F6F0E4',
    foil: '#E6C276',
    ambient: 'rgba(42, 92, 78, 0.16)',
    ribbon: '#AD4137',
  },
  moss: {
    cloth: '#465239',
    clothDark: '#313A27',
    ink: '#F6F1E6',
    foil: '#E3C37D',
    ambient: 'rgba(92, 110, 72, 0.15)',
    ribbon: '#A65432',
  },
  jade: {
    cloth: '#1F5649',
    clothDark: '#143B32',
    ink: '#F6F1E6',
    foil: '#E5C682',
    ambient: 'rgba(38, 122, 102, 0.16)',
    ribbon: '#BD8D3E',
  },
  cedar: {
    cloth: '#254239',
    clothDark: '#182C26',
    ink: '#FAF3E6',
    foil: '#F0CC7F',
    ambient: 'rgba(48, 108, 92, 0.19)',
    ribbon: '#C45335',
  },

  // Milestone III — Oxblood, Terracotta, Plum & Espresso
  burgundy: {
    cloth: '#672430',
    clothDark: '#471720',
    ink: '#FAF2E6',
    foil: '#E6C37B',
    ambient: 'rgba(138, 48, 64, 0.16)',
    ribbon: '#244A3D',
  },
  oxblood: {
    cloth: '#7A2D28',
    clothDark: '#551E1B',
    ink: '#FAF2E6',
    foil: '#E7C47D',
    ambient: 'rgba(154, 58, 50, 0.17)',
    ribbon: '#1F3B57',
  },
  mahogany: {
    cloth: '#6F3A26',
    clothDark: '#4D2719',
    ink: '#FAF2E6',
    foil: '#E8C57D',
    ambient: 'rgba(146, 78, 52, 0.16)',
    ribbon: '#254D45',
  },
  plum: {
    cloth: '#4C2742',
    clothDark: '#33192C',
    ink: '#FAF2E7',
    foil: '#E8C680',
    ambient: 'rgba(108, 54, 94, 0.17)',
    ribbon: '#B88A3B',
  },
  umber: {
    cloth: '#5E3D28',
    clothDark: '#40291A',
    ink: '#FAF3E8',
    foil: '#EAC882',
    ambient: 'rgba(128, 86, 56, 0.16)',
    ribbon: '#22445C',
  },
  espresso: {
    cloth: '#33221D',
    clothDark: '#211512',
    ink: '#FBF4E8',
    foil: '#F0CD82',
    ambient: 'rgba(122, 82, 54, 0.18)',
    ribbon: '#A83B32',
  },
};

export function toRoman(num: number): string {
  const pairs: [number, string][] = [
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let n = num;
  let out = '';
  for (const [val, sym] of pairs) {
    while (n >= val) {
      out += sym;
      n -= val;
    }
  }
  return out;
}
