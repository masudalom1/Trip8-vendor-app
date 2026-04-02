import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import { useAuthStore } from "../../../store/authStore";

export default function ChangePasswordScreen() {
  const router = useRouter();

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  const [focusedField, setFocusedField] = useState(null);

  const [newPasswordVisible, setNewPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { token } = useAuthStore();
  const [loading, setLoading] = useState(false);

  if (!fontsLoaded) return null;

  const getBorderColor = (fieldName) =>
    focusedField === fieldName ? "#0080FF" : "#666666";

  const handleSubmit = async () => {
    if (!newPassword || !confirmPassword) {
      alert("Please fill in all fields.");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (!token) {
      alert("Session expired. Please login again.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "https://trip-8-backend.vercel.app/api/profile/change-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            newPassword,   // ✅ Only new password now
          }),
        }
      );

      const data = await response.json();

      console.log("Change Password Response:", data);

      if (response.ok && data.success) {
        alert("Password changed successfully ✅");
        router.back();
      } else {
        alert(data.message || "Something went wrong");
      }

    } catch (error) {
      console.log("Change Password Error:", error);
      alert("Network Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.backRow}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.iconPlaceholder}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={22} color="#15202B" />
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>Change Password</Text>
      <Text style={styles.subtitle}>
        There are many variations of passages of Lorem Ipsum available, but the
        majority have suffered
      </Text>

      {/* New Password */}
      <View style={styles.fieldContainer}>
        <View style={[styles.inputBox, { borderColor: getBorderColor("new") }]}>
          <Text style={styles.floatingLabel}>New Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter new password"
            placeholderTextColor="#999"
            secureTextEntry={!newPasswordVisible}
            value={newPassword}
            onChangeText={setNewPassword}
            onFocus={() => setFocusedField("new")}
            onBlur={() => setFocusedField(null)}
          />
          <TouchableOpacity
            onPress={() => setNewPasswordVisible(!newPasswordVisible)}
            style={styles.eyeIcon}
          >
            <Ionicons
              name={newPasswordVisible ? "eye" : "eye-off"}
              size={20}
              color="#666"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Confirm Password */}
      <View style={styles.fieldContainer}>
        <View
          style={[styles.inputBox, { borderColor: getBorderColor("confirm") }]}
        >
          <Text style={styles.floatingLabel}>Confirm Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Confirm new password"
            placeholderTextColor="#999"
            secureTextEntry={!confirmPasswordVisible}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            onFocus={() => setFocusedField("confirm")}
            onBlur={() => setFocusedField(null)}
          />
          <TouchableOpacity
            onPress={() =>
              setConfirmPasswordVisible(!confirmPasswordVisible)
            }
            style={styles.eyeIcon}
          >
            <Ionicons
              name={confirmPasswordVisible ? "eye" : "eye-off"}
              size={20}
              color="#666"
            />
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity
        style={styles.submitButton}
        activeOpacity={0.8}
        onPress={handleSubmit}
      >
        <Text style={styles.submitText}>
          {loading ? "Please wait..." : "Submit"}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  backRow: {
    flexDirection: "row",
    marginTop: 18,
  },
  iconPlaceholder: {
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
    paddingRight: 12,
  },
  title: {
    fontFamily: "Inter_700Bold",
    fontSize: 20,
    color: "#000",
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    color: "#777",
    lineHeight: 20,
    marginBottom: 30,
  },
  fieldContainer: {
    marginBottom: 22,
  },
  inputBox: {
    borderWidth: 0.5,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 10,
    position: "relative",
  },
  floatingLabel: {
    position: "absolute",
    top: -10,
    left: 14,
    backgroundColor: "#fff",
    paddingHorizontal: 6,
    fontSize: 12,
    color: "#0080FF",
    fontFamily: "Inter_500Medium",
  },
  input: {
    fontSize: 15,
    color: "#D1D1D1",
    fontFamily: "Inter_500Medium",
    paddingRight: 30,
  },
  eyeIcon: {
    position: "absolute",
    right: 14,
    top: "35%",
  },
  submitButton: {
    backgroundColor: "#0080FF",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
     marginTop: 20,
  },
  submitText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 16,
    color: "#fff",
  },
});
