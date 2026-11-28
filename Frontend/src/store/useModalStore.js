import { create } from "zustand";

export const useModalStore = create((set) => ({
  isApplyOpen: false,
  openApply: () => set({ isApplyOpen: true }),
  closeApply: () => set({ isApplyOpen: false }),
}));