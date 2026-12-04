
import { useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const specialties = [
  "All",
  "General",
  "Dentist",
  "Cardiology",
  "Dermatology",
];

const doctors = [
  {
    id: "d1",
    name: "Dr. Ayesha Khan",
    specialty: "General",
    qualification: "MBBS, FCPS",
    clinic: "City Medical Centre",
    experience: "8 years experience",
    availability: "Available",
    initials: "AK",
    fee: "Rs. 1,500",
  },
  {
    id: "d2",
    name: "Dr. Hamza Ali",
    specialty: "Cardiology",
    qualification: "MBBS, FCPS Cardiology",
    clinic: "Heart Care Hospital",
    experience: "12 years experience",
    availability: "Available",
    initials: "HA",
    fee: "Rs. 2,500",
  },
  {
    id: "d3",
    name: "Dr. Sara Ahmed",
    specialty: "Dentist",
    qualification: "BDS, RDS",
    clinic: "Smile Dental Clinic",
    experience: "6 years experience",
    availability: "Busy",
    initials: "SA",
    fee: "Rs. 1,200",
  },
  {
    id: "d4",
    name: "Dr. Usman Raza",
    specialty: "Dermatology",
    qualification: "MBBS, FCPS Dermatology",
    clinic: "Skin Wellness Clinic",
    experience: "10 years experience",
    availability: "Available",
    initials: "UR",
    fee: "Rs. 2,000",
  },
];

export default function PatientHome() {
  const [search, setSearch] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const matchesSpecialty =
        selectedSpecialty === "All" ||
        doctor.specialty === selectedSpecialty;

      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        doctor.name.toLowerCase().includes(searchText) ||
        doctor.specialty.toLowerCase().includes(searchText) ||
        doctor.clinic.toLowerCase().includes(searchText);

      return matchesSpecialty && matchesSearch;
    });
  }, [search, selectedSpecialty]);

  const openDoctorProfile = (doctor) => {
    Alert.alert(
      doctor.name,
      "Doctor profile and consultation details will be available in Part 2."
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7FAFA" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>QLess</Text>
            <Text style={styles.greeting}>Good morning,</Text>
            <Text style={styles.patientName}>Welcome back!</Text>
          </View>

          <Pressable
            style={styles.profileButton}
            onPress={() =>
              Alert.alert("Patient Profile", "Profile screen is coming in Part 4.")
            }
          >
            <Text style={styles.profileInitial}>P</Text>
          </Pressable>
        </View>

        {/* Intro */}
        <View style={styles.introSection}>
          <Text style={styles.heading}>Find your doctor</Text>
          <Text style={styles.subheading}>
            Quality healthcare, without unnecessary waiting.
          </Text>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search doctor, specialty or clinic"
            placeholderTextColor="#91A2A5"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <Text style={styles.clearSearch}>×</Text>
            </Pressable>
          )}
        </View>

        {/* Highlight card */}
        <View style={styles.highlightCard}>
          <View style={styles.highlightContent}>
            <Text style={styles.highlightLabel}>YOUR HEALTH, YOUR TIME</Text>
            <Text style={styles.highlightTitle}>
              Skip the waiting room.
            </Text>
            <Text style={styles.highlightDescription}>
              Find a doctor and manage your visit with QLess.
            </Text>
          </View>
          <Text style={styles.highlightIcon}>✚</Text>
        </View>

        {/* Specialties */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Specialties</Text>
          <Text style={styles.sectionCaption}>Find the right care</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.specialtyList}
        >
          {specialties.map((specialty) => {
            const isSelected = selectedSpecialty === specialty;

            return (
              <Pressable
                key={specialty}
                onPress={() => setSelectedSpecialty(specialty)}
                style={[
                  styles.specialtyChip,
                  isSelected && styles.selectedSpecialtyChip,
                ]}
              >
                <Text
                  style={[
                    styles.specialtyText,
                    isSelected && styles.selectedSpecialtyText,
                  ]}
                >
                  {specialty}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Doctors */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Available doctors</Text>
            <Text style={styles.sectionCaption}>
              {filteredDoctors.length} doctors found
            </Text>
          </View>

          <Pressable
            onPress={() => {
              setSearch("");
              setSelectedSpecialty("All");
            }}
          >
            <Text style={styles.seeAll}>Clear filters</Text>
          </Pressable>
        </View>

        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doctor) => (
            <View key={doctor.id} style={styles.doctorCard}>
              <View style={styles.doctorTop}>
                <View style={styles.doctorAvatar}>
                  <Text style={styles.doctorInitials}>
                    {doctor.initials}
                  </Text>
                </View>

                <View style={styles.doctorInfo}>
                  <Text style={styles.doctorName}>{doctor.name}</Text>
                  <Text style={styles.doctorSpecialty}>
                    {doctor.specialty}
                  </Text>
                  <Text style={styles.qualification}>
                    {doctor.qualification}
                  </Text>
                </View>

                <View
                  style={[
                    styles.availabilityBadge,
                    doctor.availability === "Busy" && styles.busyBadge,
                  ]}
                >
                  <View
                    style={[
                      styles.availabilityDot,
                      doctor.availability === "Busy" && styles.busyDot,
                    ]}
                  />
                  <Text
                    style={[
                      styles.availabilityText,
                      doctor.availability === "Busy" && styles.busyText,
                    ]}
                  >
                    {doctor.availability}
                  </Text>
                </View>
              </View>

              <View style={styles.cardDivider} />

              <View style={styles.clinicRow}>
                <Text style={styles.clinicLabel}>CLINIC</Text>
                <Text style={styles.clinicName}>{doctor.clinic}</Text>
              </View>

              <View style={styles.cardFooter}>
                <View>
                  <Text style={styles.experience}>{doctor.experience}</Text>
                  <Text style={styles.fee}>{doctor.fee} / consultation</Text>
                </View>

                <Pressable
                  style={styles.viewButton}
                  onPress={() => openDoctorProfile(doctor)}
                >
                  <Text style={styles.viewButtonText}>View profile →</Text>
                </Pressable>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>⌕</Text>
            <Text style={styles.emptyTitle}>No doctors found</Text>
            <Text style={styles.emptyDescription}>
              Try another name, clinic or specialty.
            </Text>
            <Pressable
              onPress={() => {
                setSearch("");
                setSelectedSpecialty("All");
              }}
            >
              <Text style={styles.resetText}>Reset search</Text>
            </Pressable>
          </View>
        )}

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
    paddingBottom: 30,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  brand: {
    color: "#0D9488",
    fontSize: 17,
    fontWeight: "800",
    letterSpacing: 1,
    marginBottom: 15,
  },
  greeting: {
    color: "#647579",
    fontSize: 14,
  },
  patientName: {
    color: "#173638",
    fontSize: 23,
    fontWeight: "800",
    marginTop: 3,
  },
  profileButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#D9F1ED",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#BCE5DE",
  },
  profileInitial: {
    color: "#087E74",
    fontSize: 19,
    fontWeight: "800",
  },
  introSection: {
    marginTop: 27,
    marginBottom: 17,
  },
  heading: {
    color: "#173638",
    fontSize: 25,
    fontWeight: "800",
  },
  subheading: {
    color: "#748589",
    fontSize: 13,
    marginTop: 6,
    lineHeight: 19,
  },
  searchContainer: {
    height: 53,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E1EAEA",
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    marginBottom: 20,
  },
  searchIcon: {
    color: "#0D9488",
    fontSize: 25,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: "#173638",
    fontSize: 13,
  },
  clearSearch: {
    color: "#718387",
    fontSize: 23,
    paddingHorizontal: 5,
  },
  highlightCard: {
    backgroundColor: "#0D9488",
    borderRadius: 17,
    padding: 19,
    minHeight: 142,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 27,
    overflow: "hidden",
  },
  highlightContent: {
    flex: 1,
    paddingRight: 10,
  },
  highlightLabel: {
    color: "#C9F2EA",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginBottom: 9,
  },
  highlightTitle: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "800",
  },
  highlightDescription: {
    color: "#E0F7F2",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 7,
  },
  highlightIcon: {
    color: "#BCECE4",
    fontSize: 48,
    fontWeight: "300",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 13,
  },
  sectionTitle: {
    color: "#173638",
    fontSize: 18,
    fontWeight: "800",
  },
  sectionCaption: {
    color: "#8A9A9D",
    fontSize: 11,
    marginTop: 4,
  },
  specialtyList: {
    paddingBottom: 27,
    gap: 9,
  },
  specialtyChip: {
    paddingHorizontal: 17,
    paddingVertical: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E1EAEA",
    borderRadius: 22,
  },
  selectedSpecialtyChip: {
    backgroundColor: "#0D9488",
    borderColor: "#0D9488",
  },
  specialtyText: {
    color: "#607477",
    fontSize: 12,
    fontWeight: "600",
  },
  selectedSpecialtyText: {
    color: "#FFFFFF",
  },
  seeAll: {
    color: "#0D9488",
    fontSize: 12,
    fontWeight: "700",
  },
  doctorCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 15,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: "#E8EEEE",
  },
  doctorTop: {
    flexDirection: "row",
    alignItems: "center",
  },
  doctorAvatar: {
    width: 49,
    height: 49,
    borderRadius: 14,
    backgroundColor: "#DDF2EE",
    justifyContent: "center",
    alignItems: "center",
  },
  doctorInitials: {
    color: "#087E74",
    fontSize: 15,
    fontWeight: "800",
  },
  doctorInfo: {
    flex: 1,
    marginLeft: 11,
  },
  doctorName: {
    color: "#173638",
    fontSize: 14,
    fontWeight: "800",
  },
  doctorSpecialty: {
    color: "#0D9488",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 3,
  },
  qualification: {
    color: "#87979A",
    fontSize: 10,
    marginTop: 3,
  },
  availabilityBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E8F7EF",
    paddingHorizontal: 7,
    paddingVertical: 5,
    borderRadius: 10,
  },
  busyBadge: {
    backgroundColor: "#FFF2E6",
  },
  availabilityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#22A568",
    marginRight: 4,
  },
  busyDot: {
    backgroundColor: "#E59A3B",
  },
  availabilityText: {
    color: "#21875B",
    fontSize: 9,
    fontWeight: "700",
  },
  busyText: {
    color: "#B87524",
  },
  cardDivider: {
    height: 1,
    backgroundColor: "#EDF1F1",
    marginVertical: 13,
  },
  clinicRow: {
    marginBottom: 13,
  },
  clinicLabel: {
    color: "#A0ADAF",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },
  clinicName: {
    color: "#4D6265",
    fontSize: 12,
    fontWeight: "600",
    marginTop: 4,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  experience: {
    color: "#819194",
    fontSize: 10,
  },
  fee: {
    color: "#173638",
    fontSize: 12,
    fontWeight: "800",
    marginTop: 4,
  },
  viewButton: {
    backgroundColor: "#E5F5F2",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
  },
  viewButtonText: {
    color: "#087E74",
    fontSize: 11,
    fontWeight: "800",
  },
  emptyState: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 25,
    alignItems: "center",
    marginTop: 5,
  },
  emptyIcon: {
    color: "#0D9488",
    fontSize: 35,
  },
  emptyTitle: {
    color: "#173638",
    fontSize: 16,
    fontWeight: "800",
    marginTop: 8,
  },
  emptyDescription: {
    color: "#819194",
    fontSize: 12,
    textAlign: "center",
    marginTop: 6,
  },
  resetText: {
    color: "#0D9488",
    fontSize: 12,
    fontWeight: "800",
    marginTop: 13,
  },
  bottomNote: {
    color: "#9AA8AA",
    fontSize: 10,
    textAlign: "center",
    marginTop: 15,
  },
});
