import { create } from "zustand";

type FilterState = {
  search: string;
  setSearch: (value: string) => void;
};

export const useFilterStore = create<FilterState>((set) => ({
  search: "",
  setSearch: (value) => set({ search: value })
}));
