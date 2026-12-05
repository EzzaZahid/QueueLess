
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import { useQueue } from "../../../context/QueueContext";
import { doctors } from "../../../data/doctors";
import { services } from "../../../data/services";

export default function MyQueueScreen() {
  const { activeQueue } = useQueue();

  const doctor = activeQueue
    ? doctors.find((item) => item.id === activeQueue.doctorId)
    : null;

  const service = activeQueue
    ? services.find((item) => item.id === activeQueue.serviceId)
    : null;

  const handleGoHome = () => {
    router.replace("/(patient)/(tabs)/home");
  };

  const handleViewTicket = () => {
    if (!activeQueue) return;

    router.push({
      pathname: "/(patient)/queue-ticket",
      params: {
        doctorId: activeQueue.doctorId,
        serviceId: activeQueue.serviceId,
        queueNumber: activeQueue.queueNumber,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.heading}>My Queue</Text>
            <Text style={styles.subtitle}>
              Track your current consultation
            </Text>
          </View>

<View style={styles.headerActions}>
  <TouchableOpacity
    style={styles.homeButton}
    onPress={() => router.push("/(patient)/(tabs)/appointment-history")}
  >
    <Text style={styles.homeButtonText}>History</Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.homeButton}
    onPress={handleGoHome}
  >
    <Text style={styles.homeButtonText}>Home</Text>
  </TouchableOpacity>
</View>
        
        </View>

        {/* Active Queue */}
        {activeQueue && doctor && service ? (
          <>
            <View style={styles.statusCard}>
              <View style={styles.statusRow}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>You are in the queue</Text>
              </View>

              <Text style={styles.ticketLabel}>YOUR QUEUE NUMBER</Text>
              <Text style={styles.queueNumber}>
                {activeQueue.queueNumber}
              </Text>

              <Text style={styles.ticketDescription}>
                Please keep your queue number ready.
              </Text>
            </View>

            {/* Queue Progress */}
            <View style={styles.progressCard}>
              <Text style={styles.sectionTitle}>Queue Status</Text>

              <View style={styles.progressRow}>
                <View style={styles.progressItem}>
                  <Text style={styles.progressNumber}>
                    {activeQueue.peopleAhead}
                  </Text>
                  <Text style={styles.progressLabel}>People Ahead</Text>
                </View>

                <View style={styles.progressDivider} />

                <View style={styles.progressItem}>
                  <Text style={styles.progressNumber}>
                    {activeQueue.estimatedWait}
                  </Text>
                  <Text style={styles.progressLabel}>Estimated Minutes</Text>
                </View>
              </View>

              <View style={styles.infoBox}>
                <Text style={styles.infoText}>
                  Your estimated waiting time is approximately{" "}
                  {activeQueue.estimatedWait} minutes.
                </Text>
              </View>
            </View>

            {/* Doctor Details */}
            <View style={styles.detailsCard}>
              <Text style={styles.sectionTitle}>Consultation Details</Text>

              <View style={styles.doctorRow}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {doctor.initials}
                  </Text>
                </View>

                <View style={styles.doctorInfo}>
                  <Text style={styles.doctorName}>{doctor.name}</Text>
                  <Text style={styles.doctorSpecialty}>
                    {doctor.specialty}
                  </Text>
                </View>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Clinic</Text>
                <Text style={styles.detailValue}>{doctor.clinic}</Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Service</Text>
                <Text style={styles.detailValue}>{service.name}</Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Duration</Text>
                <Text style={styles.detailValue}>
                  {service.duration} minutes
                </Text>
              </View>

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Consultation Fee</Text>
                <Text style={styles.detailValue}>
                  Rs. {service.fee.toLocaleString("en-PK")}
                </Text>
              </View>
            </View>

            {/* Ticket Button */}
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleViewTicket}
            >
              <Text style={styles.primaryButtonText}>
                View Queue Ticket
              </Text>
            </TouchableOpacity>

            <Text style={styles.footerNote}>
              Queue information is simulated for this prototype.
              Live updates will be added in a future phase.
            </Text>
          </>
        ) : (
          /* Empty State */
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>◷</Text>

            <Text style={styles.emptyTitle}>
              No Active Queue
            </Text>

            <Text style={styles.emptyDescription}>
              You haven't joined any consultation queue yet.
              Find a doctor and book a consultation to see your
              queue details here.
            </Text>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleGoHome}
            >
              <Text style={styles.primaryButtonText}>
                Find a Doctor
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F8FA",
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 35,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  heading: {
    fontSize: 27,
    fontWeight: "800",
    color: "#173B45",
  },
  subtitle: {
    fontSize: 13,
    color: "#71818A",
    marginTop: 5,
  },
  homeButton: {
    backgroundColor: "#E3F2F2",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  homeButtonText: {
    color: "#087E8B",
    fontWeight: "700",
  },
  statusCard: {
    backgroundColor: "#087E8B",
    borderRadius: 20,
    padding: 23,
    marginBottom: 18,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },
  statusDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#8FF0C4",
    marginRight: 9,
  },
  statusText: {
    color: "#D8F7F2",
    fontSize: 13,
    fontWeight: "600",
  },
  ticketLabel: {
    color: "#C7E8E9",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  queueNumber: {
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "800",
    marginTop: 8,
  },
  ticketDescription: {
    color: "#D8F7F2",
    fontSize: 12,
    marginTop: 8,
  },
  progressCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 18,
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#173B45",
    marginBottom: 20,
  },
  progressRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  progressItem: {
    flex: 1,
    alignItems: "center",
  },
  progressNumber: {
    fontSize: 29,
    fontWeight: "800",
    color: "#087E8B",
  },
  progressLabel: {
    fontSize: 12,
    color: "#71818A",
    marginTop: 5,
    textAlign: "center",
  },
  progressDivider: {
    width: 1,
    height: 48,
    backgroundColor: "#E4EAED",
  },
  infoBox: {
    backgroundColor: "#EAF6F6",
    padding: 13,
    borderRadius: 10,
    marginTop: 20,
  },
  infoText: {
    color: "#27636B",
    fontSize: 12,
    lineHeight: 19,
  },
  detailsCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 18,
    marginBottom: 20,
  },
  doctorRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: "#E3F2F2",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },
  avatarText: {
    color: "#087E8B",
    fontWeight: "800",
    fontSize: 15,
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    color: "#173B45",
    fontSize: 15,
    fontWeight: "800",
  },
  doctorSpecialty: {
    color: "#71818A",
    fontSize: 12,
    marginTop: 4,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingVertical: 13,
    borderTopWidth: 1,
    borderTopColor: "#EDF1F3",
  },
  detailLabel: {
    color: "#71818A",
    fontSize: 12,
    flex: 1,
  },
  detailValue: {
    color: "#173B45",
    fontSize: 12,
    fontWeight: "700",
    flex: 1,
    textAlign: "right",
  },
  primaryButton: {
    backgroundColor: "#087E8B",
    padding: 16,
    borderRadius: 13,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
  footerNote: {
    textAlign: "center",
    color: "#8A989E",
    fontSize: 11,
    lineHeight: 18,
    marginTop: 17,
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 35,
  },
  emptyIcon: {
    fontSize: 55,
    color: "#087E8B",
    marginBottom: 15,
  },
  emptyTitle: {
    fontSize: 21,
    fontWeight: "800",
    color: "#173B45",
  },
  emptyDescription: {
    color: "#71818A",
    fontSize: 13,
    lineHeight: 21,
    textAlign: "center",
    marginTop: 12,
    marginBottom: 25,
  },
  headerActions: {
  flexDirection: "row",
  gap: 8,
},
});
