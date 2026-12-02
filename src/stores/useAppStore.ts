import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AppState {
  lastViewedTopicId: string;
  setLastViewedTopicId: (id: string) => void;

  vaultDirty: boolean;
  markVaultDirty: () => void;
  clearVaultDirty: () => void;

  hasCompletedOnboarding: boolean;
  setHasCompletedOnboarding: (v: boolean) => void;

  resetStore: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      lastViewedTopicId: "modul-a1-prolog-grammar-map",
      setLastViewedTopicId: (id) => set({ lastViewedTopicId: id }),

      vaultDirty: false,
      markVaultDirty: () => set({ vaultDirty: true }),
      clearVaultDirty: () => set({ vaultDirty: false }),

      hasCompletedOnboarding: false,
      setHasCompletedOnboarding: (v) => set({ hasCompletedOnboarding: v }),

      resetStore: () =>
        set({
          lastViewedTopicId: "modul-a1-prolog-grammar-map",
          vaultDirty: false,
          hasCompletedOnboarding: false,
        }),
    }),
    {
      name: "upword_app_state",
      partialize: (state) => ({
        lastViewedTopicId: state.lastViewedTopicId,
        hasCompletedOnboarding: state.hasCompletedOnboarding,
      }),
    },
  ),
);
