
import React from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
} from "react-native";
import { useQueue } from "../../context/QueueContext";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";

import { doctors } from "../../data/doctors";
import { services } from "../../data/services";

export default function QueueReview() {
  const params = useLocalSearchParams();
  const { setActiveQueue, addQueueToHistory } = useQueue();  const doctorId = Array.isArray(params.doctorId)
    ? params.doctorId[0]
    : params.doctorId;

  const serviceId = Array.isArray(params.serviceId)
    ? params.serviceId[0]
    : params.serviceId;

  const doctor = doctors.find((item) => item.id === doctorId);
  const service = services.find((item) => item.id === serviceId);

  // Estimated wait = people ahead × consultation duration.
  const estimatedWait = service
    ? service.peopleAhead * service.duration
    : 0;

  const formatWaitTime = (minutes) => {
    if (minutes === 0) return "No waiting time";

    if (minutes < 60) {
      return `${minutes} minutes`;
    }

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (remainingMinutes === 0) {
      return `${hours} hour${hours > 1 ? "s" : ""}`;
    }

    return `${hours}h ${remainingMinutes}m`;
  };

const handleConfirm = () => {
  const queueNumber = `QL-${Math.floor(100 + Math.random() * 900)}`;

  const queueData = {
    queueNumber,
    doctorId: doctor.id,
    serviceId: service.id,
    peopleAhead: service.peopleAhead,
    estimatedWait: service.peopleAhead * service.duration,
    createdAt: new Date().toISOString(),
  };

  setActiveQueue(queueData);
  addQueueToHistory(queueData);

  router.push({
    pathname: "/(patient)/queue-ticket",
    params: {
      doctorId: doctor.id,
      serviceId: service.id,
      queueNumber,
    },
  });
};

  if (!doctor || !service) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>Details not found</Text>
          <Text style={styles.errorText}>
            We couldn't load your selected doctor or service.
          </Text>

          <Pressable
            style={styles.primaryButton}
            onPress={() => router.back()}
          >
            <Text style={styles.primaryButtonText}>Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7FAFA" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Navigation */}
        <View style={styles.navigation}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backText}>‹</Text>
          </Pressable>

          <Text style={styles.navigationTitle}>Review Your Queue</Text>

          <View style={styles.navigationSpacer} />
        </View>

        {/* Page Heading */}
        <View style={styles.heading}>
          <Text style={styles.headingTitle}>Almost there!</Text>
          <Text style={styles.headingSubtitle}>
            Review your consultation details before joining the queue.
          </Text>
        </View>

        {/* Doctor Details */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Selected Doctor</Text>

          <View style={styles.doctorRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{doctor.initials}</Text>
            </View>

            <View style={styles.doctorInfo}>
              <Text style={styles.doctorName}>{doctor.name}</Text>
              <Text style={styles.specialty}>{doctor.specialty}</Text>
              <Text style={styles.clinic}>{doctor.clinic}</Text>
            </View>
          </View>
        </View>

        {/* Service Details */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Consultation Details</Text>

          <Text style={styles.serviceName}>{service.name}</Text>
          <Text style={styles.serviceDescription}>
            {service.description}
          </Text>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Consultation duration</Text>
            <Text style={styles.detailValue}>
              {service.duration} minutes
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Consultation fee</Text>
            <Text style={styles.feeValue}>
              Rs. {service.fee.toLocaleString("en-PK")}
            </Text>
          </View>
        </View>

        {/* Queue Estimate */}
        <View style={styles.queueCard}>
          <Text style={styles.queueTitle}>Your Queue Estimate</Text>
          <Text style={styles.queueSubtitle}>
            Based on the current sample queue information
          </Text>

          <View style={styles.queueStats}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{service.peopleAhead}</Text>
              <Text style={styles.statLabel}>People ahead</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statBox}>
              <Text style={styles.statNumber}>
                {formatWaitTime(estimatedWait)}
              </Text>
              <Text style={styles.statLabel}>Estimated wait</Text>
            </View>
          </View>

          <View style={styles.estimateNote}>
            <Text style={styles.noteIcon}>ⓘ</Text>
            <Text style={styles.noteText}>
              This is an estimated waiting time calculated using the
              number of people ahead and the consultation duration.
              Actual waiting time may vary.
            </Text>
          </View>
        </View>

        {/* Total and Confirmation */}
        <View style={styles.bottomCard}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total consultation fee</Text>
            <Text style={styles.totalAmount}>
              Rs. {service.fee.toLocaleString("en-PK")}
            </Text>
          </View>

          <Pressable
            style={styles.primaryButton}
            onPress={handleConfirm}
          >
            <Text style={styles.primaryButtonText}>
              Confirm Join Queue →
            </Text>
          </Pressable>

          <Text style={styles.disclaimer}>
            This is a simulated queue confirmation for the Phase 1 prototype.
          </Text>
        </View>

        <Text style={styles.bottomNote}>
          QLess · Healthcare, without the wait.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F7FAFA",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 35,
  },
  navigation: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5EEEE",
  },
  backText: {
    fontSize: 32,
    color: "#173F3D",
    lineHeight: 36,
  },
  navigationTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#173F3D",
  },
  navigationSpacer: {
    width: 42,
  },
  heading: {
    marginBottom: 22,
  },
  headingTitle: {
    fontSize: 27,
    fontWeight: "800",
    color: "#173F3D",
    marginBottom: 7,
  },
  headingSubtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: "#718381",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#EAF0EF",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#173F3D",
    marginBottom: 17,
  },
  doctorRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: "#DDF4F0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: "800",
    color: "#168B80",
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#173F3D",
    marginBottom: 4,
  },
  specialty: {
    fontSize: 13,
    color: "#168B80",
    fontWeight: "600",
    marginBottom: 4,
  },
  clinic: {
    fontSize: 12,
    color: "#82918F",
  },
  serviceName: {
    fontSize: 17,
    fontWeight: "700",
    color: "#173F3D",
    marginBottom: 5,
  },
  serviceDescription: {
    fontSize: 13,
    color: "#82918F",
    lineHeight: 19,
    marginBottom: 18,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#EEF2F1",
  },
  detailLabel: {
    fontSize: 13,
    color: "#718381",
  },
  detailValue: {
    fontSize: 13,
    fontWeight: "600",
    color: "#173F3D",
  },
  feeValue: {
    fontSize: 15,
    fontWeight: "800",
    color: "#168B80",
  },
  queueCard: {
    backgroundColor: "#E8F6F3",
    borderRadius: 18,
    padding: 19,
    marginBottom: 16,
  },
  queueTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#173F3D",
    marginBottom: 5,
  },
  queueSubtitle: {
    fontSize: 12,
    color: "#718381",
    lineHeight: 18,
  },
  queueStats: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    marginVertical: 22,
  },
  statBox: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 23,
    fontWeight: "800",
    color: "#168B80",
    textAlign: "center",
    marginBottom: 6,
  },
  statLabel: {
    fontSize: 12,
    color: "#718381",
    textAlign: "center",
  },
  statDivider: {
    width: 1,
    height: 45,
    backgroundColor: "#C8E4DE",
  },
  estimateNote: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    alignItems: "flex-start",
  },
  noteIcon: {
    fontSize: 17,
    color: "#168B80",
    marginRight: 9,
  },
  noteText: {
    flex: 1,
    fontSize: 11,
    lineHeight: 17,
    color: "#718381",
  },
  bottomCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#EAF0EF",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  totalLabel: {
    fontSize: 13,
    color: "#718381",
  },
  totalAmount: {
    fontSize: 19,
    fontWeight: "800",
    color: "#173F3D",
  },
  primaryButton: {
    backgroundColor: "#168B80",
    borderRadius: 13,
    paddingVertical: 16,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  disclaimer: {
    fontSize: 11,
    color: "#929F9D",
    textAlign: "center",
    lineHeight: 17,
    marginTop: 12,
  },
  bottomNote: {
    textAlign: "center",
    color: "#A0ADAB",
    fontSize: 11,
    marginTop: 24,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },
  errorTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#173F3D",
    marginBottom: 10,
  },
  errorText: {
    fontSize: 14,
    color: "#718381",
    textAlign: "center",
    marginBottom: 22,
  },
});
