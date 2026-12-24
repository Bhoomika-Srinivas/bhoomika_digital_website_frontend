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
  'business-stationery':    { bg: '#E7E5EF', ink: '#1E1B3D', accent: '#3A3480', icon: FileText,  short: 'Stationery',     cover: '/business-stationery-cover.webp' },
  'certificates-awards':    { bg: '#EDE8DD', ink: '#2B2519', accent: '#8C6D24', icon: Award,     short: 'Awards',         cover: '/certificates-awards-cover.webp' },
  'marketing-promotional':  { bg: '#F0E4E9', ink: '#3F1A2C', accent: '#B23A6E', icon: Megaphone, short: 'Marketing',      cover: '/marketing-promotional-cover.webp' },
  'corporate-branding':     { bg: '#E1EBEF', ink: '#163847', accent: '#2C6F8A', icon: Building2, short: 'Corporate',      cover: '/corporate-branding-cover.webp' },
  'exhibition-event':       { bg: '#F0EBDC', ink: '#3A321A', accent: '#9A7B22', icon: Tent,      short: 'Events' },
  'signage-glow':           { bg: '#E5E6EC', ink: '#1C1F2B', accent: '#3A3480', icon: Lightbulb, short: 'Signage' },
  'glass-film':             { bg: '#E2EDF0', ink: '#173640', accent: '#2E7385', icon: AppWindow, short: 'Glass film' },
  'apparel-accessories':    { bg: '#EDE4EB', ink: '#3A1833', accent: '#7A3368', icon: Shirt,     short: 'Apparel' },
  'photo-wall-decor':       { bg: '#E4E7EE', ink: '#1D2747', accent: '#3B4A7A', icon: Frame,     short: 'Wall decor' },
};

export const visualFor = (slug: string): CategoryVisual =>
  CATEGORY_VISUALS[slug as CategorySlug] ?? CATEGORY_VISUALS['business-stationery'];
