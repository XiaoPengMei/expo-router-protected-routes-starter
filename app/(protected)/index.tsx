import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useAuth } from "../../src/use-auth";

export default function ProtectedScreen() {
  const { signOut } = useAuth();

  const handleSignOut = () => {
    signOut();
    router.replace("/");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Protected screen</Text>
      <Text style={styles.description}>You can only see this while authenticated.</Text>
      <Pressable onPress={handleSignOut} style={styles.button}>
        <Text style={styles.buttonText}>Sign out</Text>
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
    fontSize: 24,
    fontWeight: "700"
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
