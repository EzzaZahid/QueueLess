
import { View, Text, StyleSheet, Pressable } from "react-native";
import { router } from "expo-router";

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Text style={styles.logoText}>Q</Text>
      </View>

      <Text style={styles.title}>QLess</Text>
      <Text style={styles.subtitle}>Healthcare, Without the Wait.</Text>

      <Text style={styles.description}>
        Find doctors, join queues remotely, and spend less time waiting.
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => router.push("/role-selection")}
      >
        <Text style={styles.buttonText}>Get Started →</Text>
      </Pressable>

      <Text style={styles.footer}>Your time matters.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    alignItems: "center",
    justifyContent: "center",
    padding: 28,
  },
  logo: {
    width: 85,
    height: 85,
    borderRadius: 25,
    backgroundColor: "#0F766E",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  logoText: {
    color: "#FFFFFF",
    fontSize: 48,
    fontWeight: "bold",
  },
  title: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#0F172A",
  },
  subtitle: {
    fontSize: 17,
    color: "#0F766E",
    fontWeight: "600",
    marginTop: 8,
  },
  description: {
    fontSize: 15,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 24,
    marginTop: 22,
    marginBottom: 38,
  },
  button: {
    backgroundColor: "#0F766E",
    paddingVertical: 17,
    paddingHorizontal: 55,
    borderRadius: 14,
    width: "100%",
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  footer: {
    position: "absolute",
    bottom: 35,
    color: "#94A3B8",
    fontSize: 13,
  },
});
