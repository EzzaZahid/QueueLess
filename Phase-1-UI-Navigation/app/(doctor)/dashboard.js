import { useDoctorQueue } from "../../context/DoctorQueueContext";
import { router } from "expo-router";
import React from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function DoctorDashboard() {
  const { patients, getServingPatient } = useDoctorQueue();

  const servingPatient = getServingPatient();

  const waitingPatients = patients.filter(
    (patient) => patient.status === "Waiting"
  );

  const completedPatients = patients.filter(
    (patient) => patient.status === "Completed"
  );

  const queueStats = [
    {
      label: "Waiting",
      value: String(waitingPatients.length).padStart(2, "0"),
      symbol: "◷",
      color: "#D97706",
      bg: "#FEF3C7",
    },
    {
      label: "Serving",
      value: String(servingPatient ? 1 : 0).padStart(2, "0"),
      symbol: "●",
      color: "#087E8B",
      bg: "#CCFBF1",
    },
    {
      label: "Completed",
      value: String(completedPatients.length).padStart(2, "0"),
      symbol: "✓",
      color: "#16A34A",
      bg: "#DCFCE7",
    },
  ];

  const upcomingPatients = waitingPatients.slice(0, 3);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  // Keep your existing return (...) below this point.
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F8FA" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.tag}>QLess · DOCTOR PORTAL</Text>
            <Text style={styles.greeting}>Good morning,</Text>
            <Text style={styles.doctorName}>Dr. Ayesha Khan</Text>
            <Text style={styles.date}>{today}</Text>
          </View>

          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AK</Text>
          </View>
        </View>

        {/* Clinic Availability */}
        <View style={styles.availabilityCard}>
          <View style={styles.availabilityLeft}>
            <View style={styles.onlineDot} />
            <View>
              <Text style={styles.availabilityTitle}>
                Clinic is Available
              </Text>
              <Text style={styles.availabilitySubtitle}>
                Patients can join your queue
              </Text>
            </View>
          </View>

          <Text style={styles.availabilityBadge}>OPEN</Text>
        </View>

        {/* Statistics */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today's Overview</Text>
          <Text style={styles.sectionSubtitle}>Live queue summary</Text>
        </View>

        <View style={styles.statsContainer}>
          {queueStats.map((stat) => (
            <View key={stat.label} style={styles.statCard}>
              <View style={[styles.statIcon, { backgroundColor: stat.bg }]}>
                <Text style={[styles.statSymbol, { color: stat.color }]}>
                  {stat.symbol}
                </Text>
              </View>

              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

{/* Currently Serving */}
<View style={styles.sectionHeader}>
  <Text style={styles.sectionTitle}>Currently Serving</Text>
</View>

<View style={styles.currentCard}>
  {servingPatient ? (
    <>
      <View style={styles.currentTop}>
        <View>
          <Text style={styles.currentLabel}>NOW CONSULTING</Text>
          <Text style={styles.currentPatient}>
            {servingPatient.name}
          </Text>
          <Text style={styles.currentService}>
            {servingPatient.service}
          </Text>
        </View>

        <View style={styles.queueNumberBadge}>
          <Text style={styles.queueNumberLabel}>QUEUE NO.</Text>
          <Text style={styles.queueNumber}>
            {servingPatient.number}
          </Text>
        </View>
      </View>

      <View style={styles.currentDivider} />

      <View style={styles.currentFooter}>
        <Text style={styles.currentFooterText}>
          Consultation in progress
        </Text>
        <View style={styles.servingIndicator} />
      </View>
    </>
  ) : (
    <View style={{ paddingVertical: 12 }}>
      <Text style={styles.currentPatient}>
        No patient currently serving
      </Text>
      <Text style={styles.currentService}>
        Call the next patient from Queue Management.
      </Text>
    </View>
  )}
</View>


{/* Upcoming Patients */}
<View style={styles.sectionHeader}>
  <View>
    <Text style={styles.sectionTitle}>Upcoming Patients</Text>
    <Text style={styles.sectionSubtitle}>
      Patients waiting in your queue
    </Text>
  </View>

  <Text style={styles.patientCount}>
    {waitingPatients.length} Waiting
  </Text>
</View>

<View style={styles.patientList}>
  {upcomingPatients.length > 0 ? (
    upcomingPatients.map((patient, index) => (
      <View key={patient.id}>
        <View style={styles.patientRow}>
          <View style={styles.patientPosition}>
            <Text style={styles.positionNumber}>
              {index + 1}
            </Text>
          </View>

          <View style={styles.patientInfo}>
            <Text style={styles.patientName}>
              {patient.name}
            </Text>

            <Text style={styles.patientService}>
              {patient.service}
            </Text>

            <Text style={styles.patientQueueNumber}>
              {patient.number}
            </Text>
          </View>

          <View style={styles.patientRight}>
            <Text style={styles.patientTime}>
              {patient.time}
            </Text>

            <Text
              style={[
                styles.patientStatus,
                index === 0 && styles.nextStatus,
              ]}
            >
              {index === 0 ? "Next" : "Waiting"}
            </Text>
          </View>
        </View>

        {index !== upcomingPatients.length - 1 && (
          <View style={styles.patientDivider} />
        )}
      </View>
    ))
  ) : (
    <Text style={styles.currentService}>
      No patients are waiting in the queue.
    </Text>
  )}
</View>

<Pressable
  style={styles.manageQueueButton}
  onPress={() => router.push("/(doctor)/queue")}
>
  <Text style={styles.manageQueueText}>
    Manage Full Queue →
  </Text>
</Pressable>


<Pressable
  style={styles.manageQueueButton}
  onPress={() => router.push("/(doctor)/services")}
>
  <Text style={styles.manageQueueText}>
    Manage Services →
  </Text>
</Pressable>

        {/* Footer */}
        <Text style={styles.footer}>
          QLess · Healthcare, without the wait.
        </Text>

        
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F5F8FA",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 35,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  tag: {
    color: "#087E8B",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.1,
    marginBottom: 10,
  },
  greeting: {
    fontSize: 15,
    color: "#64748B",
  },
  doctorName: {
    fontSize: 25,
    fontWeight: "800",
    color: "#172B3A",
    marginTop: 3,
  },
  date: {
    color: "#82919B",
    fontSize: 12,
    marginTop: 6,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: "#CCFBF1",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#087E8B",
    fontSize: 17,
    fontWeight: "800",
  },
  availabilityCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#E7EFF1",
    marginBottom: 28,
  },
  availabilityLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },
  onlineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#16A34A",
  },
  availabilityTitle: {
    color: "#172B3A",
    fontWeight: "700",
    fontSize: 14,
  },
  availabilitySubtitle: {
    color: "#82919B",
    fontSize: 11,
    marginTop: 4,
  },
  availabilityBadge: {
    backgroundColor: "#DCFCE7",
    color: "#15803D",
    overflow: "hidden",
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 8,
    fontWeight: "800",
    fontSize: 10,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
    marginTop: 3,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#172B3A",
  },
  sectionSubtitle: {
    color: "#82919B",
    fontSize: 11,
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 27,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    paddingVertical: 14,
    paddingHorizontal: 11,
    borderWidth: 1,
    borderColor: "#E7EFF1",
  },
  statIcon: {
    width: 31,
    height: 31,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  statSymbol: {
    fontSize: 16,
    fontWeight: "800",
  },
  statValue: {
    color: "#172B3A",
    fontSize: 23,
    fontWeight: "800",
  },
  statLabel: {
    color: "#82919B",
    fontSize: 11,
    marginTop: 4,
  },
  currentCard: {
    backgroundColor: "#087E8B",
    borderRadius: 18,
    padding: 18,
    marginBottom: 28,
  },
  currentTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  currentLabel: {
    color: "#BDE9E9",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },
  currentPatient: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "800",
    marginTop: 10,
  },
  currentService: {
    color: "#D3F1F0",
    fontSize: 12,
    marginTop: 5,
  },
  queueNumberBadge: {
    backgroundColor: "#FFFFFF",
    padding: 11,
    borderRadius: 12,
    alignItems: "center",
  },
  queueNumberLabel: {
    color: "#82919B",
    fontSize: 8,
    fontWeight: "800",
  },
  queueNumber: {
    color: "#087E8B",
    fontSize: 15,
    fontWeight: "800",
    marginTop: 5,
  },
  currentDivider: {
    height: 1,
    backgroundColor: "#FFFFFF40",
    marginVertical: 16,
  },
  currentFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  currentFooterText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "600",
  },
  servingIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#86EFAC",
  },
  patientCount: {
    color: "#087E8B",
    fontSize: 11,
    fontWeight: "700",
  },
  patientList: {
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#E7EFF1",
  },
  patientRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    gap: 11,
  },
  patientPosition: {
    width: 32,
    height: 32,
    borderRadius: 11,
    backgroundColor: "#F0F7F8",
    alignItems: "center",
    justifyContent: "center",
  },
  positionNumber: {
    color: "#087E8B",
    fontWeight: "800",
    fontSize: 13,
  },
  patientInfo: {
    flex: 1,
  },
  patientName: {
    color: "#172B3A",
    fontSize: 13,
    fontWeight: "700",
  },
  patientService: {
    color: "#82919B",
    fontSize: 10,
    marginTop: 4,
  },
  patientQueueNumber: {
    color: "#087E8B",
    fontSize: 10,
    fontWeight: "700",
    marginTop: 4,
  },
  patientRight: {
    alignItems: "flex-end",
  },
  patientTime: {
    color: "#475569",
    fontSize: 11,
    fontWeight: "600",
  },
  patientStatus: {
    color: "#82919B",
    fontSize: 10,
    marginTop: 7,
    fontWeight: "600",
  },
  nextStatus: {
    color: "#D97706",
  },
  patientDivider: {
    height: 1,
    backgroundColor: "#EDF2F4",
  },
  footer: {
    textAlign: "center",
    color: "#A0ADB5",
    fontSize: 11,
    marginTop: 27,
  },
  manageQueueButton: {
  backgroundColor: "#087E8B",
  padding: 16,
  borderRadius: 13,
  alignItems: "center",
  marginTop: 10,
},
manageQueueText: {
  color: "#FFFFFF",
  fontSize: 13,
  fontWeight: "800",
},
});
