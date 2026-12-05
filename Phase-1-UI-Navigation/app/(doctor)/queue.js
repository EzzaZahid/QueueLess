
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { useDoctorQueue } from "../../context/DoctorQueueContext";

const filters = ["All", "Waiting", "Serving", "Completed", "Skipped"];

export default function DoctorQueue() {
  const [selectedFilter, setSelectedFilter] = useState("All");

  const { patients, callNext, updatePatientStatus } = useDoctorQueue();

  const servingPatient = patients.find(
    (patient) => patient.status === "Serving"
  );

  const waitingPatients = patients.filter(
    (patient) => patient.status === "Waiting"
  );

  const filteredPatients =
    selectedFilter === "All"
      ? patients
      : patients.filter((patient) => patient.status === selectedFilter);

  const counts = {
    All: patients.length,
    Waiting: waitingPatients.length,
    Serving: patients.filter((p) => p.status === "Serving").length,
    Completed: patients.filter((p) => p.status === "Completed").length,
    Skipped: patients.filter((p) => p.status === "Skipped").length,
  };

  function getStatusStyle(status) {
    switch (status) {
      case "Serving":
        return styles.servingBadge;
      case "Completed":
        return styles.completedBadge;
      case "Skipped":
        return styles.skippedBadge;
      default:
        return styles.waitingBadge;
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F8FA" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backText}>‹</Text>
          </Pressable>

          <View style={styles.headerText}>
            <Text style={styles.tag}>DOCTOR PORTAL</Text>
            <Text style={styles.title}>Patient Queue</Text>
            <Text style={styles.subtitle}>
              Manage today's clinic appointments
            </Text>
          </View>
        </View>

        {/* Queue Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>TOTAL PATIENTS TODAY</Text>
          <Text style={styles.summaryNumber}>{patients.length}</Text>
          <Text style={styles.summaryDescription}>
            Patients registered in today's queue
          </Text>
        </View>

        {/* Queue Actions */}
        <Text style={styles.sectionTitle}>Queue Actions</Text>

        {servingPatient ? (
          <View style={styles.actionCard}>
            <Text style={styles.actionLabel}>CURRENTLY SERVING</Text>
            <Text style={styles.actionPatient}>
              {servingPatient.name}
            </Text>
            <Text style={styles.actionQueue}>
              {servingPatient.queueNumber} · {servingPatient.service}
            </Text>

            <View style={styles.actionButtons}>
              <Pressable
                style={styles.skipButton}
                onPress={() =>
                  updatePatientStatus(servingPatient.id, "Skipped")
                }
              >
                <Text style={styles.skipButtonText}>Skip Patient</Text>
              </Pressable>

              <Pressable
                style={styles.completeButton}
                onPress={() =>
                  updatePatientStatus(servingPatient.id, "Completed")
                }
              >
                <Text style={styles.completeButtonText}>
                  Complete Visit
                </Text>
              </Pressable>
            </View>

            <Text style={styles.actionHint}>
              Complete or skip this consultation before calling the next patient.
            </Text>
          </View>
        ) : waitingPatients.length > 0 ? (
          <View style={styles.actionCard}>
            <Text style={styles.actionLabel}>NO PATIENT CURRENTLY SERVING</Text>
            <Text style={styles.actionPatient}>Ready for the next patient?</Text>
            <Text style={styles.actionQueue}>
              {waitingPatients.length} patient(s) waiting
            </Text>

            <Pressable style={styles.callNextButton} onPress={callNext}>
              <Text style={styles.callNextButtonText}>
                Call Next Patient →
              </Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.actionCard}>
            <Text style={styles.actionPatient}>Queue is clear</Text>
            <Text style={styles.actionHint}>
              There are no waiting patients remaining.
            </Text>
          </View>
        )}

        {/* Filters */}
        <Text style={styles.sectionTitle}>Queue Overview</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterContainer}
        >
          {filters.map((filter) => {
            const active = selectedFilter === filter;

            return (
              <Pressable
                key={filter}
                style={[
                  styles.filterButton,
                  active && styles.activeFilter,
                ]}
                onPress={() => setSelectedFilter(filter)}
              >
                <Text
                  style={[
                    styles.filterText,
                    active && styles.activeFilterText,
                  ]}
                >
                  {filter} ({counts[filter]})
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Patient List */}
        <View style={styles.listHeader}>
          <Text style={styles.sectionTitle}>
            {selectedFilter === "All"
              ? "All Patients"
              : `${selectedFilter} Patients`}
          </Text>

          <Text style={styles.resultCount}>
            {filteredPatients.length} records
          </Text>
        </View>

        {filteredPatients.length > 0 ? (
          filteredPatients.map((patient) => (
            <Pressable
              key={patient.id}
              style={styles.patientCard}
              onPress={() =>
                router.push({
                  pathname: "/(doctor)/patient-details",
                  params: { id: patient.id },
                })
              }
            >
              <View style={styles.cardTop}>
                <View style={styles.queueBadge}>
                  <Text style={styles.queueLabel}>QUEUE</Text>
                  <Text style={styles.queueNumber}>
                    {patient.queueNumber}
                  </Text>
                </View>

                <View
                  style={[
                    styles.statusBadge,
                    getStatusStyle(patient.status),
                  ]}
                >
                  <Text style={styles.statusText}>
                    {patient.status}
                  </Text>
                </View>
              </View>

              <Text style={styles.patientName}>{patient.name}</Text>

              <Text style={styles.patientMeta}>
                {patient.age} years · {patient.gender}
              </Text>

              <View style={styles.divider} />

              <View style={styles.cardBottom}>
                <View>
                  <Text style={styles.detailLabel}>CONSULTATION</Text>
                  <Text style={styles.detailValue}>{patient.service}</Text>
                </View>

                <View style={styles.timeContainer}>
                  <Text style={styles.detailLabel}>SCHEDULED</Text>
                  <Text style={styles.detailValue}>{patient.time}</Text>
                </View>
              </View>

              <View style={styles.viewDetails}>
                <Text style={styles.viewDetailsText}>
                  View patient details →
                </Text>
              </View>
            </Pressable>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>◷</Text>
            <Text style={styles.emptyTitle}>No patients found</Text>
            <Text style={styles.emptyText}>
              There are no patients in this category.
            </Text>
          </View>
        )}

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
  content: {
    padding: 20,
    paddingBottom: 35,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
    borderWidth: 1,
    borderColor: "#E7EFF1",
  },
  backText: {
    fontSize: 30,
    color: "#172B3A",
    marginTop: -4,
  },
  headerText: {
    flex: 1,
  },
  tag: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
    color: "#087E8B",
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#172B3A",
    marginTop: 3,
  },
  subtitle: {
    color: "#82919B",
    fontSize: 11,
    marginTop: 4,
  },
  summaryCard: {
    backgroundColor: "#087E8B",
    borderRadius: 18,
    padding: 21,
    marginBottom: 25,
  },
  summaryLabel: {
    color: "#C5EBE9",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },
  summaryNumber: {
    color: "#FFFFFF",
    fontSize: 37,
    fontWeight: "800",
    marginTop: 8,
  },
  summaryDescription: {
    color: "#D3F1F0",
    fontSize: 12,
    marginTop: 3,
  },
  sectionTitle: {
    color: "#172B3A",
    fontSize: 17,
    fontWeight: "800",
  },
  actionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    padding: 17,
    marginTop: 13,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: "#E7EFF1",
  },
  actionLabel: {
    color: "#087E8B",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.8,
  },
  actionPatient: {
    color: "#172B3A",
    fontSize: 17,
    fontWeight: "800",
    marginTop: 8,
  },
  actionQueue: {
    color: "#82919B",
    fontSize: 11,
    marginTop: 5,
  },
  actionButtons: {
    flexDirection: "row",
    gap: 10,
    marginTop: 17,
  },
  skipButton: {
    flex: 1,
    padding: 13,
    borderRadius: 11,
    alignItems: "center",
    backgroundColor: "#FFF1E8",
  },
  skipButtonText: {
    color: "#B65F27",
    fontSize: 11,
    fontWeight: "800",
  },
  completeButton: {
    flex: 1,
    padding: 13,
    borderRadius: 11,
    alignItems: "center",
    backgroundColor: "#087E8B",
  },
  completeButtonText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
  },
  callNextButton: {
    backgroundColor: "#087E8B",
    padding: 14,
    borderRadius: 11,
    alignItems: "center",
    marginTop: 17,
  },
  callNextButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },
  actionHint: {
    color: "#82919B",
    fontSize: 10,
    lineHeight: 16,
    marginTop: 12,
  },
  filterContainer: {
    gap: 9,
    paddingVertical: 15,
  },
  filterButton: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 11,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E7EFF1",
  },
  activeFilter: {
    backgroundColor: "#087E8B",
    borderColor: "#087E8B",
  },
  filterText: {
    color: "#64748B",
    fontSize: 11,
    fontWeight: "700",
  },
  activeFilterText: {
    color: "#FFFFFF",
  },
  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 13,
  },
  resultCount: {
    color: "#82919B",
    fontSize: 11,
  },
  patientCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    padding: 16,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: "#E7EFF1",
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  queueBadge: {
    backgroundColor: "#F0F7F8",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 9,
  },
  queueLabel: {
    color: "#82919B",
    fontSize: 8,
    fontWeight: "800",
  },
  queueNumber: {
    color: "#087E8B",
    fontSize: 13,
    fontWeight: "800",
    marginTop: 3,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  waitingBadge: {
    backgroundColor: "#FEF3C7",
  },
  servingBadge: {
    backgroundColor: "#CCFBF1",
  },
  completedBadge: {
    backgroundColor: "#DCFCE7",
  },
  skippedBadge: {
    backgroundColor: "#FEE2E2",
  },
  statusText: {
    color: "#334155",
    fontSize: 10,
    fontWeight: "700",
  },
  patientName: {
    color: "#172B3A",
    fontSize: 16,
    fontWeight: "800",
  },
  patientMeta: {
    color: "#82919B",
    fontSize: 11,
    marginTop: 5,
  },
  divider: {
    height: 1,
    backgroundColor: "#EDF2F4",
    marginVertical: 14,
  },
  cardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  detailLabel: {
    color: "#A0ADB5",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  detailValue: {
    color: "#475569",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 5,
  },
  timeContainer: {
    alignItems: "flex-end",
  },
  viewDetails: {
    borderTopWidth: 1,
    borderTopColor: "#EDF2F4",
    marginTop: 14,
    paddingTop: 12,
  },
  viewDetailsText: {
    color: "#087E8B",
    fontSize: 11,
    fontWeight: "800",
  },
  emptyState: {
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    padding: 30,
    alignItems: "center",
    marginTop: 5,
  },
  emptyIcon: {
    fontSize: 35,
    color: "#087E8B",
  },
  emptyTitle: {
    color: "#172B3A",
    fontSize: 16,
    fontWeight: "800",
    marginTop: 12,
  },
  emptyText: {
    color: "#82919B",
    fontSize: 12,
    textAlign: "center",
    marginTop: 6,
  },
  footer: {
    textAlign: "center",
    color: "#A0ADB5",
    fontSize: 11,
    marginTop: 20,
  },
});
