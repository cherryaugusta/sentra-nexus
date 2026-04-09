import { create } from "zustand";

type WorkspaceState = {
  selectedCaseId: string | null;
  setSelectedCaseId: (id: string | null) => void;
};

export const useWorkspaceStore = create<WorkspaceState>((set) => ({
  selectedCaseId: null,
  setSelectedCaseId: (id) => set({ selectedCaseId: id })
}));
