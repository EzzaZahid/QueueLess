
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ScrollView,
   KeyboardAvoidingView,
  Keyboard,
  TouchableWithoutFeedback,
  Platform,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";

export default function AuthScreen() {
  const { role } = useLocalSearchParams();

  const isDoctor = role === "doctor";

  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const isSignup = mode === "signup";

  function handleSubmit() {
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (isSignup) {
      if (!name.trim()) {
        setError("Please enter your full name.");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
    }

// UI prototype only: no real account is created or verified.
router.replace(
  isDoctor
    ? "/(doctor)/dashboard"
    : "/(patient)/(tabs)/home"
);
} // End of handleSubmit()

return (
  <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === "ios" ? "padding" : "height"}
    keyboardVerticalOffset={Platform.OS === "ios" ? 20 : 0}
  >
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={[
          styles.scrollContent,
          { flexGrow: 1, paddingBottom: 40 },
        ]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
      >
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>{"<"} Back</Text>
        </Pressable>

        <View style={styles.logo}>
          <Text style={styles.logoText}>Q</Text>
        </View>

        <Text style={styles.brand}>QLess</Text>

        <Text style={styles.heading}>
          {isSignup ? "Create your account" : "Welcome back!"}
        </Text>

        <Text style={styles.subtitle}>
          {isDoctor
            ? "Continue as Doctor / Staff"
            : "Continue as Patient"}
        </Text>

        <View style={styles.roleBadge}>
          <Text style={styles.roleText}>
            {isDoctor ? "DOCTOR / STAFF ACCOUNT" : "PATIENT ACCOUNT"}
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.tabs}>
            <Pressable
              style={[styles.tab, !isSignup && styles.activeTab]}
              onPress={() => {
                setMode("login");
                setError("");
              }}
            >
              <Text style={[styles.tabText, !isSignup && styles.activeTabText]}>
                Login
              </Text>
            </Pressable>

            <Pressable
              style={[styles.tab, isSignup && styles.activeTab]}
              onPress={() => {
                setMode("signup");
                setError("");
              }}
            >
              <Text style={[styles.tabText, isSignup && styles.activeTabText]}>
                Sign Up
              </Text>
            </Pressable>
          </View>

          {isSignup && (
            <>
              <Text style={styles.label}>Full Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your full name"
                placeholderTextColor="#94A3B8"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
                returnKeyType="next"
              />
            </>
          )}

          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={styles.input}
            placeholder="example@email.com"
            placeholderTextColor="#94A3B8"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="next"
          />

          <Text style={styles.label}>Password</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Enter your password"
              placeholderTextColor="#94A3B8"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              returnKeyType={isSignup ? "next" : "done"}
            />
            <Pressable onPress={() => setShowPassword(!showPassword)}>
              <Text style={styles.showPassword}>
                {showPassword ? "Hide" : "Show"}
              </Text>
            </Pressable>
          </View>

          {isSignup && (
            <>
              <Text style={styles.label}>Confirm Password</Text>
              <TextInput
                style={styles.input}
                placeholder="Re-enter your password"
                placeholderTextColor="#94A3B8"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showPassword}
                returnKeyType="done"
              />
            </>
          )}

          {isDoctor && isSignup && (
            <View style={styles.notice}>
              <Text style={styles.noticeTitle}>Doctor verification</Text>
              <Text style={styles.noticeText}>
                Doctor and staff accounts will require clinic/admin
                approval before receiving access to queue management.
              </Text>
            </View>
          )}

          {!!error && (
            <Text style={styles.error}>{error}</Text>
          )}

          <Pressable style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitText}>
              {isSignup ? "Create Account" : "Login"}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => {
              setMode(isSignup ? "login" : "signup");
              setError("");
            }}
          >
            <Text style={styles.switchText}>
              {isSignup
                ? "Already have an account? Login"
                : "Don't have an account? Sign Up"}
            </Text>
          </Pressable>
        </View>

        <Text style={styles.footer}>
          Your time matters. Your healthcare, simplified.
        </Text>
      </ScrollView>
    </TouchableWithoutFeedback>
  </KeyboardAvoidingView>
);
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  scrollContent: {
    flexGrow: 1,
    padding: 25,
    paddingTop: 35,
    paddingBottom: 35,
  },
  back: {
    color: "#0F766E",
    fontWeight: "600",
    fontSize: 15,
    marginBottom: 20,
  },
  logo: {
    width: 55,
    height: 55,
    borderRadius: 17,
    backgroundColor: "#0F766E",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "bold",
  },
  brand: {
    color: "#0F766E",
    fontSize: 17,
    fontWeight: "bold",
    marginTop: 10,
  },
  heading: {
    fontSize: 29,
    fontWeight: "bold",
    color: "#1E293B",
    marginTop: 25,
  },
  subtitle: {
    color: "#64748B",
    fontSize: 15,
    marginTop: 8,
  },
  roleBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#CCFBF1",
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 16,
  },
  roleText: {
    color: "#115E59",
    fontSize: 11,
    fontWeight: "bold",
  },
  form: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 18,
    marginTop: 25,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  tabs: {
    flexDirection: "row",
    backgroundColor: "#F1F5F9",
    padding: 4,
    borderRadius: 12,
    marginBottom: 22,
  },
  tab: {
    flex: 1,
    padding: 12,
    alignItems: "center",
    borderRadius: 9,
  },
  activeTab: {
    backgroundColor: "#0F766E",
  },
  tabText: {
    color: "#64748B",
    fontWeight: "600",
  },
  activeTabText: {
    color: "#FFFFFF",
  },
  label: {
    color: "#334155",
    fontWeight: "600",
    fontSize: 13,
    marginBottom: 8,
    marginTop: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 11,
    padding: 14,
    fontSize: 14,
    color: "#1E293B",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 11,
    paddingHorizontal: 14,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 14,
    color: "#1E293B",
  },
  showPassword: {
    color: "#0F766E",
    fontWeight: "600",
    paddingLeft: 8,
  },
  notice: {
    backgroundColor: "#EFF6FF",
    padding: 13,
    borderRadius: 10,
    marginTop: 18,
  },
  noticeTitle: {
    color: "#1D4ED8",
    fontWeight: "bold",
    marginBottom: 5,
  },
  noticeText: {
    color: "#475569",
    fontSize: 12,
    lineHeight: 19,
  },
  error: {
    color: "#DC2626",
    fontSize: 13,
    marginTop: 15,
  },
  submitButton: {
    backgroundColor: "#0F766E",
    padding: 16,
    alignItems: "center",
    borderRadius: 12,
    marginTop: 25,
  },
  submitText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  switchText: {
    textAlign: "center",
    color: "#0F766E",
    fontWeight: "600",
    marginTop: 20,
  },
  footer: {
    color: "#94A3B8",
    textAlign: "center",
    fontSize: 12,
    marginTop: 25,
  },
});



// export default function AuthScreen() {

//   // States and variables

//   function handleSubmit() {

//     // Validation

//     // Navigation
//     router.replace(...);

//   } // handleSubmit ends here

//   return (
//     // Your complete UI
//   );

// } // AuthScreen ends here