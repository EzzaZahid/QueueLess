
import { View, Text, StyleSheet, Pressable } from "react-native";
import { router } from "expo-router";

export default function RoleSelectionScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Welcome to QLess</Text>
      <Text style={styles.subtitle}>
        How would you like to continue?
      </Text>

      <Pressable
        style={styles.card}
            onPress={() => router.push({
             pathname: "/auth",
            params: { role: "patient" }
           })}
      >
        <Text style={styles.icon}>👤</Text>
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>I'm a Patient</Text>
          <Text style={styles.cardDescription}>
            Find doctors and join queues remotely.
          </Text>
        </View>
        <Text style={styles.arrow}>{">"}</Text>
      </Pressable>

      <Pressable
        style={styles.card}
        onPress={() => router.push({
          pathname: "/auth",
           params: { role: "doctor" }
          })}
      >
        <Text style={styles.icon}>🩺</Text>
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>I'm a Doctor / Staff</Text>
          <Text style={styles.cardDescription}>
            Manage appointments and patient queues.
          </Text>
        </View>
        <Text style={styles.arrow}>{">"}</Text>
      </Pressable>

      <Pressable onPress={() => router.back()}>
        <Text style={styles.back}>{"<"} Back</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    justifyContent: "center",
    padding: 25,
  },
  heading: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#1E293B",
  },
  subtitle: {
    fontSize: 16,
    color: "#64748B",
    marginTop: 10,
    marginBottom: 35,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  icon: {
    fontSize: 30,
    marginRight: 15,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#0F172A",
  },
  cardDescription: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 5,
  },
  arrow: {
    fontSize: 24,
    color: "#0F766E",
  },
  back: {
    color: "#0F766E",
    fontWeight: "600",
    marginTop: 15,
  },
});
