import { createAuthGuards } from "../src/auth-guards";

describe("createAuthGuards", () => {
  it("allows only the public home route when signed out", () => {
    const guards = createAuthGuards(false);

    expect(guards).toEqual({
      allowPublicHome: true,
      allowProtectedGroup: false
    });
  });

  it("allows only protected route when signed in", () => {
    const guards = createAuthGuards(true);

    expect(guards).toEqual({
      allowPublicHome: false,
      allowProtectedGroup: true
    });
  });
});
