import { create } from 'zustand';

interface AppState {
  sidebarOpen: boolean;
  searchOpen: boolean;
  currentTheme: 'dark';
  filters: {
    region?: string;
    status?: string;
    type?: string;
    family?: string;
  };
  toggleSidebar: () => void;
  toggleSearch: () => void;
  setFilter: (key: string, value: string | undefined) => void;
  clearFilters: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  sidebarOpen: true,
  searchOpen: false,
  currentTheme: 'dark',
  filters: {},
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  toggleSearch: () => set((s) => ({ searchOpen: !s.searchOpen })),
  setFilter: (key, value) =>
    set((s) => ({ filters: { ...s.filters, [key]: value } })),
  clearFilters: () => set({ filters: {} }),
}));
