import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const useAdminStore = create(
  persist(
    (set) => ({
      adminKey: "",
      setAdminKey: (adminKey) => set({ adminKey }),
      logout: () => set({ adminKey: "" }),
    }),
    { name: "admin-key", storage: createJSONStorage(() => sessionStorage) }
  )
);