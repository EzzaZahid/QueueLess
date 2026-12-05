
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

export default function AppointmentHistoryScreen() {
  const { queueHistory } = useQueue();

  const openTicket = (item) => {
    router.push({
      pathname: "/(patient)/queue-ticket",
      params: {
        doctorId: item.doctorId,
        serviceId: item.serviceId,
        queueNumber: item.queueNumber,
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
            <Text style={styles.heading}>Appointment History</Text>
            <Text style={styles.subtitle}>
              Your previous queue bookings
            </Text>
          </View>

          <TouchableOpacity
            style={styles.homeButton}
            onPress={() => router.back()}
          >
            <Text style={styles.homeButtonText}>Back</Text>
          </TouchableOpacity>
        </View>

        {/* History List */}
        {queueHistory.length > 0 ? (
          <>
            <Text style={styles.countText}>
              {queueHistory.length} booking(s) found
            </Text>

            {queueHistory.map((item, index) => {
              const doctor = doctors.find(
                (d) => d.id === item.doctorId
              );

              const service = services.find(
                (s) => s.id === item.serviceId
              );

              if (!doctor || !service) return null;

              return (
                <View
                  key={`${item.queueNumber}-${index}`}
                  style={styles.historyCard}
                >
                  <View style={styles.cardHeader}>
                    <View>
                      <Text style={styles.queueLabel}>
                        QUEUE NUMBER
                      </Text>
                      <Text style={styles.queueNumber}>
                        {item.queueNumber}
                      </Text>
                    </View>

                    <View style={styles.statusBadge}>
                      <Text style={styles.statusText}>
                        Joined
                      </Text>
                    </View>
                  </View>

                  <View style={styles.divider} />

                  <Text style={styles.doctorName}>
                    {doctor.name}
                  </Text>

                  <Text style={styles.specialty}>
                    {doctor.specialty} • {doctor.clinic}
                  </Text>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Service</Text>
                    <Text style={styles.detailValue}>
                      {service.name}
                    </Text>
                  </View>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Date</Text>
                    <Text style={styles.detailValue}>
                      {new Date(item.createdAt).toLocaleDateString()}
                    </Text>
                  </View>

                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Estimated Wait</Text>
                    <Text style={styles.detailValue}>
                      {item.estimatedWait} minutes
                    </Text>
                  </View>

                  <TouchableOpacity
                    style={styles.ticketButton}
                    onPress={() => openTicket(item)}
                  >
                    <Text style={styles.ticketButtonText}>
                      View Ticket →
                    </Text>
                  </TouchableOpacity>
                </View>
              );
            })}
          </>
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>◷</Text>

            <Text style={styles.emptyTitle}>
              No Appointment History
            </Text>

            <Text style={styles.emptyDescription}>
              Your queue bookings will appear here once you
              join a consultation queue.
            </Text>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => router.replace("/(patient)/(tabs)/home")}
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
    fontSize: 24,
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
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
  },
  homeButtonText: {
    color: "#087E8B",
    fontWeight: "700",
  },
  countText: {
    color: "#71818A",
    fontSize: 13,
    marginBottom: 15,
  },
  historyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    padding: 18,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  queueLabel: {
    color: "#71818A",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
  },
  queueNumber: {
    color: "#087E8B",
    fontSize: 23,
    fontWeight: "800",
    marginTop: 5,
  },
  statusBadge: {
    backgroundColor: "#E3F5EC",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },
  statusText: {
    color: "#188452",
    fontSize: 11,
    fontWeight: "700",
  },
  divider: {
    height: 1,
    backgroundColor: "#EDF1F3",
    marginVertical: 17,
  },
  doctorName: {
    color: "#173B45",
    fontSize: 16,
    fontWeight: "800",
  },
  specialty: {
    color: "#71818A",
    fontSize: 12,
    marginTop: 5,
    marginBottom: 15,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#F0F2F3",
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
  ticketButton: {
    backgroundColor: "#EAF6F6",
    padding: 13,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 15,
  },
  ticketButtonText: {
    color: "#087E8B",
    fontSize: 13,
    fontWeight: "800",
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    marginTop: 35,
  },
  emptyIcon: {
    color: "#087E8B",
    fontSize: 55,
    marginBottom: 15,
  },
  emptyTitle: {
    color: "#173B45",
    fontSize: 20,
    fontWeight: "800",
  },
  emptyDescription: {
    color: "#71818A",
    fontSize: 13,
    lineHeight: 21,
    textAlign: "center",
    marginTop: 12,
    marginBottom: 25,
  },
  primaryButton: {
    backgroundColor: "#087E8B",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    width: "100%",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
});
