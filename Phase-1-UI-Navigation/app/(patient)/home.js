
import { View, Text, StyleSheet } from "react-native";

export default function PatientHome() {
  return (
    <View style={styles.container}>
      <Text style={styles.tag}>QLess | PATIENT</Text>
      <Text style={styles.title}>Find Your Doctor</Text>
      <Text style={styles.subtitle}>
        Healthcare without unnecessary waiting.
      </Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Welcome to QLess!</Text>
        <Text style={styles.cardText}>
          Your patient dashboard will help you discover doctors,
          explore services, and join queues remotely.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 25,
    justifyContent: "center",
  },
  tag: {
    color: "#0F766E",
    fontWeight: "bold",
    marginBottom: 15,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#1E293B",
  },
  subtitle: {
    color: "#64748B",
    fontSize: 15,
    marginTop: 10,
  },
  card: {
    backgroundColor: "#CCFBF1",
    padding: 22,
    borderRadius: 18,
    marginTop: 30,
  },
  cardTitle: {
    color: "#115E59",
    fontSize: 19,
    fontWeight: "bold",
  },
  cardText: {
    color: "#334155",
    lineHeight: 23,
    marginTop: 10,
  },
});
