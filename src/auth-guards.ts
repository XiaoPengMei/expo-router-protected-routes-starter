export type AuthGuards = {
  allowSignInScreen: boolean;
  allowProtectedGroup: boolean;
};

export function createAuthGuards(isAuthenticated: boolean): AuthGuards {
  return {
    allowSignInScreen: !isAuthenticated,
    allowProtectedGroup: isAuthenticated
  };
}
