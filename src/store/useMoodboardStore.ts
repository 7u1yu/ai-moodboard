import { create } from 'zustand';
import type { InspirationItem } from '../data/demoInspirations';
import { generateInspirations } from '../data/demoInspirations';

type AppState = 'input' | 'generating' | 'canvas';

interface MoodboardStore {
  state: AppState;
  style: string; colorTags: string[]; materialTags: string[]; moodTags: string[];
  freeInput: string;
  items: InspirationItem[];

  setState: (s: AppState) => void;
  toggleTag: (category: 'colorTags' | 'materialTags' | 'moodTags', tag: string) => void;
  setStyle: (s: string) => void;
  setFreeInput: (t: string) => void;
  generate: () => void;
  reorder: (from: number, to: number) => void;
  removeItem: (id: string) => void;
  reset: () => void;
}

export const useMoodboardStore = create<MoodboardStore>((set) => ({
  state: 'input', style: '', colorTags: [], materialTags: [], moodTags: [], freeInput: '', items: [],

  setState: (s) => set({ state: s }),
  setStyle: (s) => set({ style: s }),
  setFreeInput: (t) => set({ freeInput: t }),
  toggleTag: (cat, tag) => set((s) => {
    const arr = s[cat];
    return { [cat]: arr.includes(tag) ? arr.filter((t) => t !== tag) : [...arr, tag] };
  }),

  generate: () => {
    set({ state: 'generating' });
    setTimeout(() => {
      const st = useMoodboardStore.getState();
      const items = generateInspirations(st.style, st.colorTags, st.materialTags, st.moodTags);
      set({ items, state: 'canvas' });
    }, 2500);
  },

  reorder: (from, to) => set((s) => {
    const arr = [...s.items];
    const [moved] = arr.splice(from, 1);
    arr.splice(to, 0, moved);
    return { items: arr };
  }),

  removeItem: (id) => set((s) => ({ items: s.items.filter((it) => it.id !== id) })),
  reset: () => set({ state: 'input', style: '', colorTags: [], materialTags: [], moodTags: [], freeInput: '', items: [] }),
}));
