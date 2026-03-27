import { Stack } from "expo-router";

import { createAuthGuards } from "../src/auth-guards";
import { useAuth } from "../src/use-auth";

export default function RootLayout() {
  const { isAuthenticated } = useAuth();
  const guards = createAuthGuards(isAuthenticated);

  return (
    <Stack screenOptions={{ headerTitleAlign: "center" }}>
      <Stack.Protected guard={guards.allowSignInScreen}>
        <Stack.Screen name="sign-in" options={{ title: "Sign in" }} />
      </Stack.Protected>

      <Stack.Protected guard={guards.allowProtectedGroup}>
        <Stack.Screen name="(protected)" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}
