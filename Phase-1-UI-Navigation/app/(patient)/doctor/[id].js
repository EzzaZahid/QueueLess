import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
  Alert,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import { doctors } from "../../../data/doctors";

export default function DoctorDetails() {
  const { id } = useLocalSearchParams();
  const [busyModalVisible, setBusyModalVisible] = useState(false);
  const doctor = doctors.find((item) => item.id === id);

  if (!doctor) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.notFound}>
          <Text style={styles.notFoundTitle}>Doctor not found</Text>
          <Text style={styles.notFoundText}>
            We couldn't find the selected doctor.
          </Text>
          <Pressable style={styles.primaryButton} onPress={() => router.back()}>
            <Text style={styles.primaryButtonText}>Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const isAvailable = doctor.availability === "Available";

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7FAFA" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Navigation */}
        <View style={styles.navigation}>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backText}>‹</Text>
          </Pressable>

          <Text style={styles.navigationTitle}>Doctor Profile</Text>

          <View style={styles.navigationSpacer} />
        </View>

        {/* Doctor Profile Header */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{doctor.initials}</Text>
          </View>

          <Text style={styles.doctorName}>{doctor.name}</Text>
          <Text style={styles.specialty}>{doctor.specialty}</Text>
          <Text style={styles.qualification}>
            {doctor.qualification}
          </Text>

          <View style={styles.experienceBadge}>
            <Text style={styles.experienceText}>
              {doctor.experience}
            </Text>
          </View>

          <View
            style={[
              styles.statusBadge,
              !isAvailable && styles.busyBadge,
            ]}
          >
            <View
              style={[
                styles.statusDot,
                !isAvailable && styles.busyDot,
              ]}
            />
            <Text
              style={[
                styles.statusText,
                !isAvailable && styles.busyText,
              ]}
            >
              {doctor.availability}
            </Text>
          </View>
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About Doctor</Text>
          <Text style={styles.aboutText}>{doctor.about}</Text>
        </View>

        {/* Clinic Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Clinic Information</Text>

          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Text style={styles.iconText}>+</Text>
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Clinic Name</Text>
              <Text style={styles.infoValue}>{doctor.clinic}</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Text style={styles.iconText}>⌖</Text>
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Clinic Address</Text>
              <Text style={styles.infoValue}>{doctor.address}</Text>
            </View>
          </View>
        </View>

        {/* Consultation Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Consultation Details</Text>

          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Text style={styles.iconText}>Rs</Text>
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Consultation Fee</Text>
              <Text style={styles.infoValue}>{doctor.fee}</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Text style={styles.iconText}>◷</Text>
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Estimated Duration</Text>
              <Text style={styles.infoValue}>
                {doctor.consultationDuration}
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Text style={styles.iconText}>◉</Text>
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Languages</Text>
              <Text style={styles.infoValue}>{doctor.languages}</Text>
            </View>
          </View>
        </View>

        {/* Working Hours */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Working Hours</Text>
          <View style={styles.scheduleCard}>
            <Text style={styles.scheduleText}>
              {doctor.workingHours}
            </Text>
          </View>
        </View>

        {/* Consultation Action */}
        <View style={styles.actionCard}>
          <View>
            <Text style={styles.actionLabel}>Consultation fee</Text>
            <Text style={styles.actionFee}>{doctor.fee}</Text>
          </View>

<Pressable
  style={styles.primaryButton}
  onPress={() => {
    if (doctor.availability !== "Available") {
      setBusyModalVisible(true);
      return;
    }

    router.push({
      pathname: "/(patient)/select-service",
      params: { doctorId: doctor.id },
    });
  }}
>
  <Text style={styles.primaryButtonText}>
    Continue →
  </Text>
</Pressable>

        </View>

        <Text style={styles.bottomNote}>
          QLess · Healthcare, without the wait.
        </Text>
      </ScrollView>

      <Modal
  transparent={true}
  visible={busyModalVisible}
  animationType="fade"
  onRequestClose={() => setBusyModalVisible(false)}
>
  <View style={styles.modalOverlay}>
    <View style={styles.modalCard}>
      <Text style={styles.modalIcon}>!</Text>

      <Text style={styles.modalTitle}>
        Doctor Currently Busy
      </Text>

      <Text style={styles.modalMessage}>
        {doctor.name} is currently marked as busy.
        Please select another available doctor.
      </Text>

      <Pressable
        style={styles.modalButton}
        onPress={() => setBusyModalVisible(false)}
      >
        <Text style={styles.modalButtonText}>
          Got it
        </Text>
      </Pressable>
    </View>
  </View>
</Modal>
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
    paddingBottom: 30,
  },
  navigation: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E4ECEC",
    alignItems: "center",
    justifyContent: "center",
  },
  backText: {
    color: "#173638",
    fontSize: 31,
    lineHeight: 35,
  },
  navigationTitle: {
    color: "#173638",
    fontSize: 16,
    fontWeight: "800",
  },
  navigationSpacer: {
    width: 42,
  },
  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 19,
    alignItems: "center",
    padding: 23,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#E8EEEE",
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 25,
    backgroundColor: "#DDF2EE",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },
  avatarText: {
    color: "#087E74",
    fontSize: 27,
    fontWeight: "800",
  },
  doctorName: {
    color: "#173638",
    fontSize: 21,
    fontWeight: "800",
    textAlign: "center",
  },
  specialty: {
    color: "#0D9488",
    fontSize: 14,
    fontWeight: "700",
    marginTop: 7,
  },
  qualification: {
    color: "#819194",
    fontSize: 12,
    marginTop: 5,
    textAlign: "center",
  },
  experienceBadge: {
    backgroundColor: "#EAF5F3",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 7,
    marginTop: 14,
  },
  experienceText: {
    color: "#087E74",
    fontSize: 11,
    fontWeight: "700",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E8F7EF",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginTop: 12,
  },
  busyBadge: {
    backgroundColor: "#FFF2E6",
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#22A568",
    marginRight: 6,
  },
  busyDot: {
    backgroundColor: "#E59A3B",
  },
  statusText: {
    color: "#21875B",
    fontSize: 11,
    fontWeight: "700",
  },
  busyText: {
    color: "#B87524",
  },
  section: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 17,
    marginTop: 16,
    borderWidth: 1,
    borderColor: "#E8EEEE",
  },
  sectionTitle: {
    color: "#173638",
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 13,
  },
  aboutText: {
    color: "#718387",
    fontSize: 13,
    lineHeight: 21,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 13,
  },
  infoIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#EAF5F3",
    alignItems: "center",
    justifyContent: "center",
  },
  iconText: {
    color: "#0D9488",
    fontSize: 15,
    fontWeight: "800",
  },
  infoContent: {
    flex: 1,
    marginLeft: 12,
  },
  infoLabel: {
    color: "#96A4A6",
    fontSize: 10,
    marginBottom: 4,
  },
  infoValue: {
    color: "#304C4F",
    fontSize: 13,
    fontWeight: "700",
  },
  scheduleCard: {
    backgroundColor: "#EAF5F3",
    borderRadius: 12,
    padding: 14,
  },
  scheduleText: {
    color: "#087E74",
    fontSize: 12,
    fontWeight: "700",
    lineHeight: 19,
  },
  actionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginTop: 17,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E8EEEE",
  },
  actionLabel: {
    color: "#8A9A9D",
    fontSize: 10,
  },
  actionFee: {
    color: "#173638",
    fontSize: 18,
    fontWeight: "800",
    marginTop: 4,
  },
  primaryButton: {
    backgroundColor: "#0D9488",
    paddingHorizontal: 17,
    paddingVertical: 13,
    borderRadius: 11,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },
  bottomNote: {
    color: "#9AA8AA",
    fontSize: 10,
    textAlign: "center",
    marginTop: 20,
  },
  notFound: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 25,
  },
  notFoundTitle: {
    color: "#173638",
    fontSize: 21,
    fontWeight: "800",
  },
  notFoundText: {
    color: "#819194",
    fontSize: 13,
    marginTop: 8,
    marginBottom: 20,
  },
  modalOverlay: {
  flex: 1,
  backgroundColor: "rgba(0,0,0,0.45)",
  justifyContent: "center",
  alignItems: "center",
  padding: 25,
},
modalCard: {
  backgroundColor: "#FFFFFF",
  width: "100%",
  maxWidth: 350,
  borderRadius: 22,
  padding: 25,
  alignItems: "center",
},
modalIcon: {
  width: 48,
  height: 48,
  borderRadius: 24,
  backgroundColor: "#FEE2E2",
  color: "#DC2626",
  textAlign: "center",
  textAlignVertical: "center",
  fontSize: 28,
  fontWeight: "800",
  overflow: "hidden",
},
modalTitle: {
  fontSize: 19,
  fontWeight: "800",
  color: "#163333",
  marginTop: 16,
},
modalMessage: {
  fontSize: 14,
  color: "#718096",
  textAlign: "center",
  lineHeight: 22,
  marginTop: 10,
},
modalButton: {
  backgroundColor: "#0D9488",
  paddingVertical: 13,
  paddingHorizontal: 35,
  borderRadius: 12,
  marginTop: 22,
},
modalButtonText: {
  color: "#FFFFFF",
  fontWeight: "800",
  fontSize: 14,
},
});
