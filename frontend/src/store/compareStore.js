import { create } from 'zustand';

const MAX_COMPARE = 3;

const useCompareStore = create((set, get) => ({
  items: [],

  add: (property) => {
    const { items } = get();
    if (items.find(p => p.id === property.id)) return;
    if (items.length >= MAX_COMPARE) return;
    set({ items: [...items, property] });
  },

  remove: (propertyId) => set((state) => ({ items: state.items.filter(p => p.id !== propertyId) })),

  clear: () => set({ items: [] }),

  has: (propertyId) => get().items.some(p => p.id === propertyId),

  isFull: () => get().items.length >= MAX_COMPARE,
}));

export default useCompareStore;
