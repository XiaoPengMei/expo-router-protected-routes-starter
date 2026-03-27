import { createAuthGuards } from "../src/auth-guards";

describe("createAuthGuards", () => {
  it("allows only sign-in route when signed out", () => {
    const guards = createAuthGuards(false);

    expect(guards).toEqual({
      allowSignInScreen: true,
      allowProtectedGroup: false
    });
  });

  it("allows only protected route when signed in", () => {
    const guards = createAuthGuards(true);

    expect(guards).toEqual({
      allowSignInScreen: false,
      allowProtectedGroup: true
    });
  });
});
