import { create } from 'zustand';

export const useNavigationStore = create((set) => ({
  currentPage: 'home',
  params: {},
  navigate: (page, params = {}) => set({ currentPage: page, params }),
  isAboutDrawerOpen: false,
  toggleAboutDrawer: () => set((state) => ({ isAboutDrawerOpen: !state.isAboutDrawerOpen })),
  closeAboutDrawer: () => set({ isAboutDrawerOpen: false }),
}));
