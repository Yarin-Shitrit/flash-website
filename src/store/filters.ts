import { create } from 'zustand';

interface FiltersStore {
  categorySlug: string | null;
  minPrice: number | null;
  maxPrice: number | null;
  inStockOnly: boolean;
  sortBy: 'price_asc' | 'price_desc' | 'name_asc' | 'newest';
  searchQuery: string;
  setCategory: (slug: string | null) => void;
  setPriceRange: (min: number | null, max: number | null) => void;
  setInStockOnly: (value: boolean) => void;
  setSortBy: (sort: FiltersStore['sortBy']) => void;
  setSearchQuery: (query: string) => void;
  reset: () => void;
}

const defaults = {
  categorySlug: null,
  minPrice: null,
  maxPrice: null,
  inStockOnly: false,
  sortBy: 'newest' as const,
  searchQuery: '',
};

export const useFiltersStore = create<FiltersStore>((set) => ({
  ...defaults,
  setCategory: (slug) => set({ categorySlug: slug }),
  setPriceRange: (min, max) => set({ minPrice: min, maxPrice: max }),
  setInStockOnly: (value) => set({ inStockOnly: value }),
  setSortBy: (sort) => set({ sortBy: sort }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  reset: () => set(defaults),
}));
