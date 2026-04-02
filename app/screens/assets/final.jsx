import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { useRouter } from 'expo-router';
const ResortSuccessScreen = () => {
      const router = useRouter();
  return (
    <View style={styles.container}>
      {/* Checkmark Icon */}
      <View style={styles.iconContainer}>
        <Icon name="checkmark-circle" size={100} color="#1E90FF" />
      </View>

      {/* Title */}
      <Text style={styles.title}>Added Resort Successfully</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Now you can attach your this resort without hassle so that customer can
        select you over others
      </Text>

      {/* Link Button */}
      <TouchableOpacity onPress={() => router.push("../../(tabs)/assets")}>
        <Text style={styles.link}>Go To Assets</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ResortSuccessScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  iconContainer: {
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1E90FF",
    marginBottom: 12,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginBottom: 25,
    lineHeight: 20,
  },
  link: {
    fontSize: 16,
    color: "#1E90FF",
    fontWeight: "500",
    textDecorationLine: "underline",
  },
});
