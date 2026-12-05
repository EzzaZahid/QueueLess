
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import { useDoctorQueue } from "../../context/DoctorQueueContext";

export default function PatientDetails() {
  const { id } = useLocalSearchParams();
  const { patients, callNext, updatePatientStatus } = useDoctorQueue();

  const patient = patients.find((item) => item.id === id);

  if (!patient) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Patient not found.</Text>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const statusColor =
    patient.status === "Serving"
      ? "#087E8B"
      : patient.status === "Completed"
      ? "#168653"
      : patient.status === "Skipped"
      ? "#C27A22"
      : "#64748B";

  const hasServingPatient = patients.some(
    (item) => item.status === "Serving"
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backIcon}>
            <Text style={styles.backIconText}>‹</Text>
          </Pressable>

          <Text style={styles.headerTitle}>Patient Details</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Patient Profile */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {patient.name
                .split(" ")
                .map((word) => word[0])
                .join("")}
            </Text>
          </View>

          <Text style={styles.patientName}>{patient.name}</Text>
          <Text style={styles.patientMeta}>
            {patient.age} years · {patient.gender}
          </Text>

          <View
            style={[
              styles.statusBadge,
              { backgroundColor: statusColor + "18" },
            ]}
          >
            <View
              style={[styles.statusDot, { backgroundColor: statusColor }]}
            />
            <Text style={[styles.statusText, { color: statusColor }]}>
              {patient.status}
            </Text>
          </View>
        </View>

        {/* Queue Information */}
        <Text style={styles.sectionTitle}>Queue Information</Text>

        <View style={styles.infoCard}>
          <InfoRow label="Queue Number" value={patient.queueNumber} />
          <InfoRow label="Appointment Time" value={patient.time} />
          <InfoRow label="Consultation Type" value={patient.service} />
          <InfoRow label="Current Status" value={patient.status} last />
        </View>

        {/* Consultation Information */}
        <Text style={styles.sectionTitle}>Consultation Information</Text>

        <View style={styles.infoCard}>
          <Text style={styles.fieldLabel}>Reason for Visit</Text>
          <Text style={styles.reasonText}>{patient.reason}</Text>
        </View>

        {/* Patient Actions */}
        <Text style={styles.sectionTitle}>Patient Actions</Text>

        <View style={styles.actionCard}>
          {patient.status === "Serving" ? (
            <>
              <Text style={styles.actionDescription}>
                This patient is currently being served. Update the status when
                the consultation ends.
              </Text>

              <Pressable
                style={styles.completeButton}
                onPress={() =>
                  updatePatientStatus(patient.id, "Completed")
                }
              >
                <Text style={styles.completeButtonText}>
                  Complete Consultation
                </Text>
              </Pressable>

              <Pressable
                style={styles.skipButton}
                onPress={() =>
                  updatePatientStatus(patient.id, "Skipped")
                }
              >
                <Text style={styles.skipButtonText}>Skip Patient</Text>
              </Pressable>
            </>
          ) : patient.status === "Waiting" && !hasServingPatient ? (
            <>
              <Text style={styles.actionDescription}>
                No patient is currently being served. You can call this patient
                next.
              </Text>

              <Pressable
                style={styles.completeButton}
                onPress={() => {
                  callNext();
                }}
              >
                <Text style={styles.completeButtonText}>
                  Call Next Patient
                </Text>
              </Pressable>
            </>
          ) : (
            <Text style={styles.actionDescription}>
              {patient.status === "Waiting"
                ? "This patient is waiting. Finish the current consultation before calling the next patient."
                : patient.status === "Completed"
                ? "This consultation has been completed."
                : "This patient has been skipped."}
            </Text>
          )}
        </View>

        {/* Prototype Notice */}
        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>Prototype Information</Text>
          <Text style={styles.noticeText}>
            This is sample patient information for the QLess UI prototype.
            No real patient records are stored.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoRow({ label, value, last }) {
  return (
    <View style={[styles.infoRow, !last && styles.rowBorder]}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text style={styles.fieldValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F8F9",
  },
  content: {
    paddingBottom: 25,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  backIconText: {
    fontSize: 32,
    color: "#183B43",
    lineHeight: 35,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#183B43",
  },
  profileCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginTop: 8,
    padding: 24,
    borderRadius: 20,
    alignItems: "center",
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "#DDF1F1",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  avatarText: {
    color: "#087E8B",
    fontSize: 24,
    fontWeight: "800",
  },
  patientName: {
    fontSize: 21,
    fontWeight: "800",
    color: "#183B43",
  },
  patientMeta: {
    color: "#829297",
    fontSize: 13,
    marginTop: 5,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 15,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 7,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "800",
  },
  sectionTitle: {
    marginHorizontal: 22,
    marginTop: 25,
    marginBottom: 12,
    color: "#183B43",
    fontSize: 16,
    fontWeight: "800",
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    paddingHorizontal: 17,
    paddingVertical: 4,
    borderRadius: 16,
  },
  infoRow: {
    paddingVertical: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#EDF1F2",
  },
  fieldLabel: {
    color: "#829297",
    fontSize: 12,
    flexShrink: 1,
  },
  fieldValue: {
    color: "#183B43",
    fontSize: 12,
    fontWeight: "700",
    textAlign: "right",
    flexShrink: 1,
  },
  reasonText: {
    color: "#52666C",
    fontSize: 13,
    lineHeight: 21,
    marginTop: 10,
    marginBottom: 15,
  },
  actionCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    padding: 17,
    borderRadius: 16,
  },
  actionDescription: {
    color: "#52666C",
    fontSize: 12,
    lineHeight: 19,
    marginBottom: 14,
  },
  completeButton: {
    backgroundColor: "#087E8B",
    padding: 14,
    borderRadius: 11,
    alignItems: "center",
  },
  completeButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },
  skipButton: {
    backgroundColor: "#FFF1E8",
    padding: 14,
    borderRadius: 11,
    alignItems: "center",
    marginTop: 10,
  },
  skipButtonText: {
    color: "#B65F27",
    fontSize: 12,
    fontWeight: "800",
  },
  notice: {
    backgroundColor: "#EAF5F5",
    margin: 20,
    marginTop: 22,
    padding: 16,
    borderRadius: 14,
  },
  noticeTitle: {
    color: "#087E8B",
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 6,
  },
  noticeText: {
    color: "#52666C",
    fontSize: 12,
    lineHeight: 19,
  },
  errorText: {
    textAlign: "center",
    marginTop: 40,
    color: "#183B43",
    fontSize: 16,
  },
  backButton: {
    alignSelf: "center",
    backgroundColor: "#087E8B",
    padding: 13,
    borderRadius: 10,
    marginTop: 20,
  },
  backButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
});
