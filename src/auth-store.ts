export type AuthSnapshot = {
  isAuthenticated: boolean;
};

const listeners = new Set<() => void>();

let snapshot: AuthSnapshot = {
  isAuthenticated: false
};

export function getAuthSnapshot(): AuthSnapshot {
  return snapshot;
}

export function subscribeToAuth(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

function emitChange(): void {
  listeners.forEach((listener) => {
    listener();
  });
}

export function signIn(): void {
  snapshot = {
    isAuthenticated: true
  };
  emitChange();
}

export function signOut(): void {
  snapshot = {
    isAuthenticated: false
  };
  emitChange();
}

export function resetAuthStateForTests(): void {
  snapshot = {
    isAuthenticated: false
  };
  emitChange();
}
