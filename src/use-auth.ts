import { useSyncExternalStore } from "react";

import {
  getAuthSnapshot,
  signIn,
  signOut,
  subscribeToAuth
} from "./auth-store";

export type UseAuthResult = {
  isAuthenticated: boolean;
  signIn: () => void;
  signOut: () => void;
};

export function useAuth(): UseAuthResult {
  const authSnapshot = useSyncExternalStore(
    subscribeToAuth,
    getAuthSnapshot,
    getAuthSnapshot
  );

  return {
    isAuthenticated: authSnapshot.isAuthenticated,
    signIn,
    signOut
  };
}
