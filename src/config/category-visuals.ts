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
  'business-stationery':   { bg: '#26208F', ink: '#ffffff', accent: '#F4D64A', icon: FileText,  short: 'Stationery',     cover: '/business-stationery-cover.webp' },
  'certificates-awards':   { bg: '#0D0C14', ink: '#ffffff', accent: '#F4D64A', icon: Award,     short: 'Awards',         cover: '/certificates-awards-cover.webp' },
  'marketing-promotional': { bg: '#A3155F', ink: '#ffffff', accent: '#F4D64A', icon: Megaphone, short: 'Marketing',      cover: '/marketing-promotional-cover.webp' },
  'corporate-branding':    { bg: '#0E6E96', ink: '#ffffff', accent: '#F4D64A', icon: Building2, short: 'Corporate',      cover: '/corporate-branding-cover.webp' },
  'exhibition-event':      { bg: '#E8CF6A', ink: '#0D0C14', accent: '#A3155F', icon: Tent,      short: 'Events' },
  'signage-glow':          { bg: '#0D0C14', ink: '#ffffff', accent: '#4CC3F0', icon: Lightbulb, short: 'Signage' },
  'glass-film':            { bg: '#D5E6EC', ink: '#0D0C14', accent: '#26208F', icon: AppWindow, short: 'Glass film' },
  'apparel-accessories':   { bg: '#5E1F4F', ink: '#ffffff', accent: '#4CC3F0', icon: Shirt,     short: 'Apparel' },
  'photo-wall-decor':      { bg: '#1D2747', ink: '#ffffff', accent: '#4CC3F0', icon: Frame,     short: 'Wall decor' },
};

export const visualFor = (slug: string): CategoryVisual =>
  CATEGORY_VISUALS[slug as CategorySlug] ?? CATEGORY_VISUALS['business-stationery'];
