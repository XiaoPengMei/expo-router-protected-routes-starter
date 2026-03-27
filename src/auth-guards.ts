export type AuthGuards = {
  allowPublicHome: boolean;
  allowProtectedGroup: boolean;
};

export function createAuthGuards(isAuthenticated: boolean): AuthGuards {
  return {
    allowPublicHome: !isAuthenticated,
    allowProtectedGroup: isAuthenticated
  };
}
