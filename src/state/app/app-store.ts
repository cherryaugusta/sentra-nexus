import { create } from "zustand";

type AppState = {
  degradedMode: boolean;
  setDegradedMode: (value: boolean) => void;
};

export const useAppStore = create<AppState>((set) => ({
  degradedMode: false,
  setDegradedMode: (value) => set({ degradedMode: value })
}));
