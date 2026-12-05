
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function PatientProfileScreen() {
  const [isEditing, setIsEditing] = useState(false);

  // Sample profile data for Phase 1
  const [name, setName] = useState("Patient User");
  const [email, setEmail] = useState("patient@example.com");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");

  const handleSave = () => {
    setIsEditing(false);
  };

  const handleLogout = () => {
    router.replace("/");
  };

  const renderField = (label, value, setter, placeholder) => (
    <View style={styles.fieldContainer}>
      <Text style={styles.fieldLabel}>{label}</Text>

      {isEditing ? (
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={setter}
          placeholder={placeholder}
          placeholderTextColor="#9AA8AD"
        />
      ) : (
        <Text style={styles.fieldValue}>
          {value || "Not provided"}
        </Text>
      )}
    </View>
  );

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
            <Text style={styles.heading}>My Profile</Text>
            <Text style={styles.subtitle}>
              Manage your personal information
            </Text>
          </View>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
        </View>

        {/* Profile Identity */}
        <View style={styles.identityCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {name.trim() ? name.trim().charAt(0).toUpperCase() : "P"}
            </Text>
          </View>

          <Text style={styles.profileName}>
            {name || "Patient User"}
          </Text>

          <Text style={styles.profileEmail}>
            {email || "No email provided"}
          </Text>

          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>PATIENT ACCOUNT</Text>
          </View>
        </View>

        {/* Personal Information */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Personal Information
            </Text>

            <TouchableOpacity
              onPress={() => {
                if (isEditing) {
                  handleSave();
                } else {
                  setIsEditing(true);
                }
              }}
            >
              <Text style={styles.editText}>
                {isEditing ? "Save" : "Edit"}
              </Text>
            </TouchableOpacity>
          </View>

          {renderField("Full Name", name, setName, "Enter your name")}
          {renderField("Email Address", email, setEmail, "Enter your email")}
          {renderField("Phone Number", phone, setPhone, "Enter phone number")}
          {renderField("Age", age, setAge, "Enter your age")}
        </View>

        {/* Account Shortcuts */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>My Account</Text>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => router.push("/(patient)/(tabs)/my-queue")}
          >
            <View style={styles.menuIcon}>
              <Text style={styles.menuIconText}>◷</Text>
            </View>

            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>My Queue</Text>
              <Text style={styles.menuSubtitle}>
                View your active queue
              </Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <View style={styles.menuDivider} />

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => router.push("/(patient)/(tabs)/appointment-history")}
          >
            <View style={styles.menuIcon}>
              <Text style={styles.menuIconText}>▤</Text>
            </View>

            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>Appointment History</Text>
              <Text style={styles.menuSubtitle}>
                View your previous bookings
              </Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Logout */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          QLess — Healthcare, Without the Wait.
        </Text>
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
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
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
  backButton: {
    backgroundColor: "#E3F2F2",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
  },
  backButtonText: {
    color: "#087E8B",
    fontWeight: "700",
  },
  identityCard: {
    backgroundColor: "#087E8B",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 13,
  },
  avatarText: {
    color: "#087E8B",
    fontSize: 34,
    fontWeight: "800",
  },
  profileName: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "800",
  },
  profileEmail: {
    color: "#D8F7F2",
    fontSize: 13,
    marginTop: 5,
  },
  roleBadge: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 14,
  },
  roleText: {
    color: "#087E8B",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },
  sectionCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 18,
    marginBottom: 18,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    color: "#173B45",
    fontSize: 17,
    fontWeight: "800",
    marginBottom: 10,
  },
  editText: {
    color: "#087E8B",
    fontSize: 13,
    fontWeight: "800",
  },
  fieldContainer: {
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#EDF1F3",
  },
  fieldLabel: {
    color: "#71818A",
    fontSize: 12,
    marginBottom: 7,
  },
  fieldValue: {
    color: "#173B45",
    fontSize: 14,
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    borderColor: "#DCE5E8",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    color: "#173B45",
    fontSize: 14,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
  },
  menuIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#EAF6F6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 13,
  },
  menuIconText: {
    color: "#087E8B",
    fontSize: 21,
    fontWeight: "700",
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    color: "#173B45",
    fontSize: 14,
    fontWeight: "700",
  },
  menuSubtitle: {
    color: "#87969B",
    fontSize: 11,
    marginTop: 4,
  },
  arrow: {
    color: "#087E8B",
    fontSize: 26,
  },
  menuDivider: {
    height: 1,
    backgroundColor: "#EDF1F3",
  },
  logoutButton: {
    backgroundColor: "#FCECEC",
    padding: 16,
    borderRadius: 13,
    alignItems: "center",
    marginTop: 3,
  },
  logoutText: {
    color: "#C43D3D",
    fontSize: 14,
    fontWeight: "800",
  },
  footer: {
    textAlign: "center",
    color: "#9AA8AD",
    fontSize: 11,
    marginTop: 22,
  },
});
