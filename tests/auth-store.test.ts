import {
  getAuthSnapshot,
  resetAuthStateForTests,
  signIn,
  signOut,
  subscribeToAuth
} from "../src/auth-store";

describe("auth-store", () => {
  beforeEach(() => {
    resetAuthStateForTests();
  });

  it("keeps auth state in memory only", () => {
    expect(getAuthSnapshot().isAuthenticated).toBe(false);

    signIn();
    expect(getAuthSnapshot().isAuthenticated).toBe(true);

    signOut();
    expect(getAuthSnapshot().isAuthenticated).toBe(false);
  });

  it("notifies subscribers when auth state changes", () => {
    const listener = jest.fn();
    const unsubscribe = subscribeToAuth(listener);

    signIn();
    signOut();

    expect(listener).toHaveBeenCalledTimes(2);
    unsubscribe();
  });
});
