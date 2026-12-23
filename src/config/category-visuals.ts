import {
  FileText, Award, Megaphone, Building2, Tent, Lightbulb, AppWindow, Shirt, Frame,
  type LucideIcon,
} from 'lucide-react';
import type { CategorySlug } from '@/shared/types/models';

// One look per category: a background colour, an accent and an icon. Product
// visuals, category tiles and page headers all draw from this, so a category
// looks the same everywhere. `cover` is a real photo in /public where one exists.

export interface CategoryVisual {
  bg: string;
  ink: string;      // text colour on bg
  accent: string;
  icon: LucideIcon;
  short: string;    // short display name for tiles
  cover?: string;
}

export const CATEGORY_VISUALS: Record<CategorySlug, CategoryVisual> = {
  'business-stationery':   { bg: '#2D24B5', ink: '#ffffff', accent: '#FFDE00', icon: FileText,  short: 'Stationery',     cover: '/business-stationery-cover.webp' },
  'certificates-awards':   { bg: '#0D0C14', ink: '#ffffff', accent: '#FFDE00', icon: Award,     short: 'Awards',         cover: '/certificates-awards-cover.webp' },
  'marketing-promotional': { bg: '#EC008C', ink: '#ffffff', accent: '#FFDE00', icon: Megaphone, short: 'Marketing',      cover: '/marketing-promotional-cover.webp' },
  'corporate-branding':    { bg: '#00AEEF', ink: '#0D0C14', accent: '#EC008C', icon: Building2, short: 'Corporate',      cover: '/corporate-branding-cover.webp' },
  'exhibition-event':      { bg: '#FFDE00', ink: '#0D0C14', accent: '#EC008C', icon: Tent,      short: 'Events' },
  'signage-glow':          { bg: '#0D0C14', ink: '#ffffff', accent: '#00AEEF', icon: Lightbulb, short: 'Signage' },
  'glass-film':            { bg: '#BFEAFA', ink: '#0D0C14', accent: '#2D24B5', icon: AppWindow, short: 'Glass film' },
  'apparel-accessories':   { bg: '#EC008C', ink: '#ffffff', accent: '#00AEEF', icon: Shirt,     short: 'Apparel' },
  'photo-wall-decor':      { bg: '#2D24B5', ink: '#ffffff', accent: '#00AEEF', icon: Frame,     short: 'Wall decor' },
};

export const visualFor = (slug: string): CategoryVisual =>
  CATEGORY_VISUALS[slug as CategorySlug] ?? CATEGORY_VISUALS['business-stationery'];
