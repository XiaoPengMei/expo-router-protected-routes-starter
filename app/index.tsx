import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useAuth } from "../src/use-auth";

export default function SignInScreen() {
  const { signIn } = useAuth();

  const handleSignIn = () => {
    signIn();
    router.replace("/(protected)");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Expo Router Protected Routes Starter</Text>
      <Text style={styles.description}>Sign in to enter the only protected screen.</Text>
      <Pressable onPress={handleSignIn} style={styles.button}>
        <Text style={styles.buttonText}>Sign in</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 12,
    backgroundColor: "#fff"
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center"
  },
  description: {
    fontSize: 16,
    color: "#444",
    textAlign: "center"
  },
  button: {
    marginTop: 8,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: "#111"
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600"
  }
});
