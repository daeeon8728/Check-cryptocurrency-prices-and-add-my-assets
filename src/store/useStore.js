import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set) => ({
      marketData: [], // Array of coin data: { id, symbol, name, current_price, price_change_percentage_24h, total_volume }
      isLoading: true,
      lastUpdated: null,
      
      // My Portfolio State
      myAssets: [], // Initialize empty, will be hydrated from localStorage

      setMarketData: (data) => set({ marketData: data, isLoading: false, lastUpdated: Date.now() }),
      setIsLoading: (loading) => set({ isLoading: loading }),
      
      addAsset: (asset) => set((state) => ({ 
        myAssets: [...state.myAssets, { ...asset, id: Date.now().toString() }] 
      })),
      removeAsset: (id) => set((state) => ({ 
        myAssets: state.myAssets.filter(a => a.id !== id) 
      })),
    }),
    {
      name: 'portfolio-storage', // item name in local storage
      partialize: (state) => ({ myAssets: state.myAssets }), // only save myAssets
    }
  )
);
