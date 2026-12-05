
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

const initialPatients = [
  {
    id: "p1",
    queueNumber: "QL-103",
    name: "Sara Malik",
    age: 28,
    gender: "Female",
    service: "General Consultation",
    time: "10:10 AM",
    status: "Serving",
  },
  {
    id: "p2",
    queueNumber: "QL-104",
    name: "Muhammad Ahmed",
    age: 35,
    gender: "Male",
    service: "General Consultation",
    time: "10:30 AM",
    status: "Waiting",
  },
  {
    id: "p3",
    queueNumber: "QL-105",
    name: "Fatima Noor",
    age: 24,
    gender: "Female",
    service: "Follow-up Visit",
    time: "10:50 AM",
    status: "Waiting",
  },
  {
    id: "p4",
    queueNumber: "QL-106",
    name: "Ali Hassan",
    age: 42,
    gender: "Male",
    service: "General Consultation",
    time: "11:10 AM",
    status: "Waiting",
  },
  {
    id: "p5",
    queueNumber: "QL-107",
    name: "Ayesha Siddiqui",
    age: 31,
    gender: "Female",
    service: "Routine Checkup",
    time: "11:30 AM",
    status: "Completed",
  },
  {
    id: "p6",
    queueNumber: "QL-108",
    name: "Usman Tariq",
    age: 39,
    gender: "Male",
    service: "General Consultation",
    time: "11:50 AM",
    status: "Skipped",
  },
];

const filters = ["All", "Waiting", "Serving", "Completed"];

export default function DoctorQueue() {
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filteredPatients =
    selectedFilter === "All"
      ? initialPatients
      : initialPatients.filter(
          (patient) => patient.status === selectedFilter
        );

  const counts = {
    All: initialPatients.length,
    Waiting: initialPatients.filter((p) => p.status === "Waiting").length,
    Serving: initialPatients.filter((p) => p.status === "Serving").length,
    Completed: initialPatients.filter((p) => p.status === "Completed").length,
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
          <Text style={styles.summaryNumber}>{initialPatients.length}</Text>
          <Text style={styles.summaryDescription}>
            Patients registered in today's queue
          </Text>
        </View>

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

                <View style={[styles.statusBadge, getStatusStyle(patient.status)]}>
                  <Text style={styles.statusText}>{patient.status}</Text>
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
    marginBottom: 27,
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
