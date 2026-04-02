import { create } from "zustand";
import { Profile } from "@repo/types";

export interface AuthState {
  session: { userId?: string; email?: string } | null;
  profile: Profile | null;
  setSession: (session: AuthState["session"]) => void;
  setProfile: (profile: Profile | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  profile: null,
  setSession: (session) => set({ session }),
  setProfile: (profile) => set({ profile }),
}));

export interface UIState {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  darkMode: false,
  setDarkMode: (darkMode) => set({ darkMode }),
}));
