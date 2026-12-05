import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
  Alert,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";

import { doctors } from "../../data/doctors";
import { services } from "../../data/services";

export default function SelectService() {
  const { doctorId } = useLocalSearchParams();

  const doctor = doctors.find((item) => item.id === doctorId);

  const doctorServices = services.filter(
    (service) => service.doctorId === doctorId
  );

const [selectedService, setSelectedService] = useState(null);
  if (!doctor) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Doctor not found</Text>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>Go Back</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const handleContinue = () => {
    if (!selectedService) {
      Alert.alert("Select a service", "Please choose a service first.");
      return;
    }

    router.push({
      pathname: "/(patient)/queue-review",
      params: {
        doctorId: doctor.id,
        serviceId: selectedService.id,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.backText}>‹ Back</Text>
          </Pressable>

          <Text style={styles.stepText}>STEP 1 OF 3</Text>
        </View>

        <View style={styles.intro}>
          <Text style={styles.title}>Choose a Service</Text>
          <Text style={styles.subtitle}>
            Select the consultation you need.
          </Text>
        </View>

        <View style={styles.doctorCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{doctor.initials}</Text>
          </View>

          <View style={styles.doctorInfo}>
            <Text style={styles.doctorName}>{doctor.name}</Text>
            <Text style={styles.specialty}>{doctor.specialty}</Text>
            <Text style={styles.clinic}>{doctor.clinic}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Available Services</Text>

        {doctorServices.map((service) => {
          const isSelected = selectedService?.id === service.id;

          return (
            <Pressable
              key={service.id}
              style={[
                styles.serviceCard,
                isSelected && styles.selectedCard,
              ]}
              onPress={() => setSelectedService(service)}
            >
              <View style={styles.serviceTop}>
                <View style={styles.radio}>
                  {isSelected && <View style={styles.radioInner} />}
                </View>

                <View style={styles.serviceInfo}>
                  <Text style={styles.serviceName}>{service.name}</Text>
                  <Text style={styles.description}>
                    {service.description}
                  </Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.detailsRow}>
                <View>
                  <Text style={styles.detailLabel}>Consultation Fee</Text>
                  <Text style={styles.fee}>
                    Rs. {service.fee.toLocaleString("en-PK")}
                  </Text>
                </View>

                <View>
                  <Text style={styles.detailLabel}>Duration</Text>
                  <Text style={styles.detailValue}>
                    {service.duration} minutes
                  </Text>
                </View>

                <View>
                  <Text style={styles.detailLabel}>People Ahead</Text>
                  <Text style={styles.detailValue}>
                    {service.peopleAhead}
                  </Text>
                </View>
              </View>
            </Pressable>
          );
        })}

        {doctorServices.length === 0 && (
          <Text style={styles.emptyText}>
            No services are currently listed for this doctor.
          </Text>
        )}

        <View style={styles.bottomSpace} />
      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Text style={styles.footerLabel}>Selected Fee</Text>
          <Text style={styles.footerFee}>
            {selectedService
              ? `Rs. ${selectedService.fee.toLocaleString("en-PK")}`
              : "Not selected"}
          </Text>
        </View>

        <Pressable
          style={[
            styles.continueButton,
            !selectedService && styles.disabledButton,
          ]}
          onPress={handleContinue}
        >
          <Text style={styles.continueText}>Continue →</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7FAFA",
  },
  header: {
    paddingHorizontal: 22,
    paddingTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  backText: {
    color: "#0D9488",
    fontSize: 16,
    fontWeight: "700",
  },
  stepText: {
    color: "#94A3B8",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
  },
  intro: {
    paddingHorizontal: 22,
    marginTop: 28,
    marginBottom: 22,
  },
  title: {
    fontSize: 27,
    fontWeight: "800",
    color: "#163333",
  },
  subtitle: {
    fontSize: 14,
    color: "#718096",
    marginTop: 7,
  },
  doctorCard: {
    backgroundColor: "#E8F7F5",
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 28,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#0D9488",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "800",
  },
  doctorInfo: {
    marginLeft: 13,
    flex: 1,
  },
  doctorName: {
    color: "#163333",
    fontSize: 16,
    fontWeight: "800",
  },
  specialty: {
    color: "#0D9488",
    fontSize: 13,
    fontWeight: "700",
    marginTop: 3,
  },
  clinic: {
    color: "#718096",
    fontSize: 12,
    marginTop: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#163333",
    marginHorizontal: 22,
    marginBottom: 14,
  },
  serviceCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    padding: 17,
    borderRadius: 17,
    marginBottom: 14,
    borderWidth: 1.5,
    borderColor: "#E5EEEE",
  },
  selectedCard: {
    borderColor: "#0D9488",
    backgroundColor: "#F0FBF9",
  },
  serviceTop: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  radio: {
    width: 21,
    height: 21,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#0D9488",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    marginTop: 2,
  },
  radioInner: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: "#0D9488",
  },
  serviceInfo: {
    flex: 1,
  },
  serviceName: {
    color: "#163333",
    fontSize: 15,
    fontWeight: "800",
  },
  description: {
    color: "#718096",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },
  divider: {
    height: 1,
    backgroundColor: "#E8EEEE",
    marginVertical: 15,
  },
  detailsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  detailLabel: {
    color: "#94A3B8",
    fontSize: 10,
    marginBottom: 5,
  },
  fee: {
    color: "#0D9488",
    fontSize: 15,
    fontWeight: "800",
  },
  detailValue: {
    color: "#334155",
    fontSize: 12,
    fontWeight: "700",
  },
  emptyText: {
    color: "#718096",
    textAlign: "center",
    margin: 25,
  },
  bottomSpace: {
    height: 110,
  },
  footer: {
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E8EEEE",
    paddingHorizontal: 22,
    paddingVertical: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerLabel: {
    color: "#94A3B8",
    fontSize: 11,
  },
  footerFee: {
    color: "#163333",
    fontSize: 17,
    fontWeight: "800",
    marginTop: 3,
  },
  continueButton: {
    backgroundColor: "#0D9488",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 13,
  },
  disabledButton: {
    backgroundColor: "#9CCBC6",
  },
  continueText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
});
