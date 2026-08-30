import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Product } from '../types/product';

interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface AppState {
  // Sidebar state
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;

  // Favorites state
  favorites: Product[];
  toggleFavorite: (product: Product) => void;
  isFavorite: (id: number) => boolean;

  // Recently viewed state
  recentlyViewed: Product[];
  addRecentlyViewed: (product: Product) => void;
  clearRecentlyViewed: () => void;

  // Purge product helper
  removeProductFromStore: (id: number | string) => void;

  // Table preferences
  pageSize: number;
  setPageSize: (size: number) => void;

  // Toast notifications
  toasts: ToastMessage[];
  addToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Sidebar
      sidebarCollapsed: false,
      toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),

      // Favorites
      favorites: [],
      toggleFavorite: (product) => set((state) => {
        const exists = state.favorites.some((item) => item.id === product.id);
        const newFavorites = exists
          ? state.favorites.filter((item) => item.id !== product.id)
          : [product, ...state.favorites];
        
        get().addToast(
          exists ? `Removed ${product.name} from favorites` : `Added ${product.name} to favorites`,
          exists ? 'info' : 'success'
        );

        return { favorites: newFavorites };
      }),
      isFavorite: (id) => get().favorites.some((item) => item.id === id),

      // Recently viewed (limit to 20 products)
      recentlyViewed: [],
      addRecentlyViewed: (product) => set((state) => {
        const filtered = state.recentlyViewed.filter((item) => item.id !== product.id);
        const updated = [product, ...filtered].slice(0, 20);
        return { recentlyViewed: updated };
      }),
      clearRecentlyViewed: () => set({ recentlyViewed: [] }),

      // Purge product from favorites & recently viewed
      removeProductFromStore: (id) => set((state) => ({
        favorites: state.favorites.filter((item) => item.id !== Number(id) && item.id !== id),
        recentlyViewed: state.recentlyViewed.filter((item) => item.id !== Number(id) && item.id !== id),
      })),

      // Preferences
      pageSize: 10,
      setPageSize: (size) => set({ pageSize: size }),

      // Toasts
      toasts: [],
      addToast: (message, type = 'success') => set((state) => {
        const id = Math.random().toString(36).substring(2, 9);
        return { toasts: [...state.toasts, { id, message, type }] };
      }),
      removeToast: (id) => set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
      })),
    }),
    {
      name: 'aivinix_product_admin_storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        sidebarCollapsed: state.sidebarCollapsed,
        favorites: state.favorites,
        recentlyViewed: state.recentlyViewed,
        pageSize: state.pageSize,
      }),
    }
  )
);
