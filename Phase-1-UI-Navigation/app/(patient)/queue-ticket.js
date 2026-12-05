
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
import { router, useLocalSearchParams } from "expo-router";

import { doctors } from "../../data/doctors";
import { services } from "../../data/services";

export default function QueueTicket() {
  const params = useLocalSearchParams();

  const doctorId = Array.isArray(params.doctorId)
    ? params.doctorId[0]
    : params.doctorId;

  const serviceId = Array.isArray(params.serviceId)
    ? params.serviceId[0]
    : params.serviceId;

  const queueNumber = Array.isArray(params.queueNumber)
    ? params.queueNumber[0]
    : params.queueNumber;

  const doctor = doctors.find((item) => item.id === doctorId);
  const service = services.find((item) => item.id === serviceId);

  if (!doctor || !service || !queueNumber) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>Ticket unavailable</Text>
          <Text style={styles.errorText}>
            We couldn't load your queue ticket.
          </Text>

          <Pressable
            style={styles.primaryButton}
            onPress={() => router.replace("/(patient)/(tabs)/home")}
          >
            <Text style={styles.primaryButtonText}>Go to Home</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const estimatedWait = service.peopleAhead * service.duration;

  const formatWaitTime = (minutes) => {
    if (minutes === 0) return "No waiting time";

    if (minutes < 60) return `${minutes} minutes`;

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (remainingMinutes === 0) {
      return `${hours} hour${hours > 1 ? "s" : ""}`;
    }

    return `${hours}h ${remainingMinutes}m`;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7FAFA" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Success Header */}
        <View style={styles.successHeader}>
          <View style={styles.successIcon}>
            <Text style={styles.checkmark}>✓</Text>
          </View>

          <Text style={styles.successTitle}>You're in the queue!</Text>

          <Text style={styles.successSubtitle}>
            Your queue ticket has been generated successfully.
          </Text>
        </View>

        {/* Ticket */}
        <View style={styles.ticket}>
          <View style={styles.ticketHeader}>
            <Text style={styles.brandName}>QLess</Text>
            <Text style={styles.ticketLabel}>QUEUE TICKET</Text>
          </View>

          <View style={styles.ticketNumberSection}>
            <Text style={styles.ticketNumberLabel}>YOUR QUEUE NUMBER</Text>
            <Text style={styles.ticketNumber}>{queueNumber}</Text>
            <View style={styles.activeBadge}>
              <View style={styles.activeDot} />
              <Text style={styles.activeText}>Joined (Simulated)</Text>
            </View>
          </View>

          <View style={styles.dashedDivider}>
            <View style={styles.cutoutLeft} />
            <View style={styles.dashLine} />
            <View style={styles.cutoutRight} />
          </View>

          {/* Doctor */}
          <View style={styles.detailSection}>
            <Text style={styles.sectionLabel}>DOCTOR</Text>
            <Text style={styles.detailTitle}>{doctor.name}</Text>
            <Text style={styles.detailSubtitle}>{doctor.specialty}</Text>
          </View>

          {/* Clinic */}
          <View style={styles.detailSection}>
            <Text style={styles.sectionLabel}>CLINIC</Text>
            <Text style={styles.detailTitle}>{doctor.clinic}</Text>
            <Text style={styles.detailSubtitle}>{doctor.address}</Text>
          </View>

          {/* Service */}
          <View style={styles.detailSection}>
            <Text style={styles.sectionLabel}>SELECTED SERVICE</Text>
            <Text style={styles.detailTitle}>{service.name}</Text>
            <Text style={styles.detailSubtitle}>
              {service.duration} minutes consultation
            </Text>
          </View>

          <View style={styles.dashedDivider}>
            <View style={styles.cutoutLeft} />
            <View style={styles.dashLine} />
            <View style={styles.cutoutRight} />
          </View>

          {/* Queue Information */}
          <View style={styles.queueInfo}>
            <View style={styles.queueInfoItem}>
              <Text style={styles.queueInfoNumber}>
                {service.peopleAhead}
              </Text>
              <Text style={styles.queueInfoLabel}>People Ahead</Text>
            </View>

            <View style={styles.queueInfoDivider} />

            <View style={styles.queueInfoItem}>
              <Text style={styles.queueInfoNumber}>
                {formatWaitTime(estimatedWait)}
              </Text>
              <Text style={styles.queueInfoLabel}>Estimated Wait</Text>
            </View>
          </View>

          {/* Fee */}
          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>Consultation Fee</Text>
            <Text style={styles.feeValue}>
              Rs. {service.fee.toLocaleString("en-PK")}
            </Text>
          </View>

          <Text style={styles.ticketFooter}>
            Thank you for choosing QLess!
          </Text>
        </View>

        {/* Information */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>What's next?</Text>
          <Text style={styles.infoText}>
            Keep your queue number handy. In a future version, QLess
            will provide live queue updates and notifications when
            your turn approaches.
          </Text>
        </View>

        <Pressable
  style={styles.primaryButton}
  onPress={() => router.push("/(patient)/(tabs)/my-queue")}
>
  <Text style={styles.primaryButtonText}>
    Track My Queue →
  </Text>
</Pressable>

        {/* Home Button */}
        <Pressable
          style={styles.primaryButton}
          onPress={() => router.replace("/(patient)/(tabs)/home")}
        >
          <Text style={styles.primaryButtonText}>
            Back to Patient Home →
          </Text>
        </Pressable>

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
    paddingTop: 25,
    paddingBottom: 35,
  },
  successHeader: {
    alignItems: "center",
    marginBottom: 25,
  },
  successIcon: {
    width: 65,
    height: 65,
    borderRadius: 33,
    backgroundColor: "#DDF4EC",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  checkmark: {
    fontSize: 35,
    fontWeight: "800",
    color: "#168B80",
  },
  successTitle: {
    fontSize: 25,
    fontWeight: "800",
    color: "#173F3D",
    marginBottom: 7,
    textAlign: "center",
  },
  successSubtitle: {
    fontSize: 13,
    color: "#82918F",
    textAlign: "center",
    lineHeight: 20,
  },
  ticket: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E6EFED",
  },
  ticketHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  brandName: {
    fontSize: 23,
    fontWeight: "900",
    color: "#168B80",
  },
  ticketLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
    color: "#82918F",
  },
  ticketNumberSection: {
    alignItems: "center",
    marginBottom: 23,
  },
  ticketNumberLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#82918F",
    letterSpacing: 1,
    marginBottom: 8,
  },
  ticketNumber: {
    fontSize: 42,
    fontWeight: "900",
    color: "#168B80",
    letterSpacing: 2,
    marginBottom: 10,
  },
  activeBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E5F5EE",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },
  activeDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#16A36F",
    marginRight: 7,
  },
  activeText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#16845D",
  },
  dashedDivider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 17,
    marginHorizontal: -20,
  },
  cutoutLeft: {
    width: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: "#F7FAFA",
    marginLeft: -9,
  },
  dashLine: {
    flex: 1,
    borderTopWidth: 1,
    borderStyle: "dashed",
    borderColor: "#C9DAD6",
  },
  cutoutRight: {
    width: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: "#F7FAFA",
    marginRight: -9,
  },
  detailSection: {
    marginVertical: 9,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
    color: "#91A09E",
    marginBottom: 6,
  },
  detailTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#173F3D",
    marginBottom: 4,
  },
  detailSubtitle: {
    fontSize: 12,
    color: "#82918F",
    lineHeight: 18,
  },
  queueInfo: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 15,
    backgroundColor: "#E8F6F3",
    borderRadius: 14,
  },
  queueInfoItem: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 5,
  },
  queueInfoNumber: {
    fontSize: 20,
    fontWeight: "900",
    color: "#168B80",
    marginBottom: 5,
    textAlign: "center",
  },
  queueInfoLabel: {
    fontSize: 11,
    color: "#718381",
    textAlign: "center",
  },
  queueInfoDivider: {
    height: 40,
    width: 1,
    backgroundColor: "#C8E4DE",
  },
  feeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#EDF2F1",
    paddingTop: 17,
    marginTop: 17,
  },
  feeLabel: {
    fontSize: 13,
    color: "#718381",
  },
  feeValue: {
    fontSize: 17,
    fontWeight: "800",
    color: "#173F3D",
  },
  ticketFooter: {
    fontSize: 12,
    color: "#168B80",
    fontWeight: "600",
    textAlign: "center",
    marginTop: 22,
  },
  infoCard: {
    backgroundColor: "#E8F6F3",
    padding: 17,
    borderRadius: 16,
    marginTop: 17,
    marginBottom: 20,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#173F3D",
    marginBottom: 7,
  },
  infoText: {
    fontSize: 12,
    lineHeight: 19,
    color: "#718381",
  },
  primaryButton: {
    backgroundColor: "#168B80",
    paddingVertical: 16,
    borderRadius: 13,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  bottomNote: {
    textAlign: "center",
    color: "#A0ADAB",
    fontSize: 11,
    marginTop: 22,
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
