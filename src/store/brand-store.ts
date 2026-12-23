import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export const INKS = [
  { name: 'Indigo', value: '#2d2a8c' },
  { name: 'Red',    value: '#d6231c' },
  { name: 'Forest', value: '#2c5148' },
  { name: 'Brick',  value: '#7a3322' },
  { name: 'Black',  value: '#211a17' },
] as const;

export const DEFAULT_BRAND = 'Bhoomika Digital';
export const MAX_BRAND_LENGTH = 22;

interface BrandState {
  /** What the visitor typed. Empty means the site shows its own name. */
  name: string;
  ink: string;
  setName: (name: string) => void;
  setInk: (ink: string) => void;
}

/** The name and ink colour printed on every product mockup, kept for the visit. */
export const useBrand = create<BrandState>()(
  persist(
    (set) => ({
      name: '',
      ink: INKS[0].value,
      setName: (name) => set({ name: name.slice(0, MAX_BRAND_LENGTH) }),
      setInk: (ink) => set({ ink }),
    }),
    { name: 'bh_brand_preview', storage: createJSONStorage(() => sessionStorage) }
  )
);
