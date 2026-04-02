import { useAppStore } from "@/store";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuthStore } from "../../store/authStore";

import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";

import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const { theme } = useAppStore();
  const { user, token, checkAuth, isLoading, setUser } = useAuthStore();
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState("Upcoming");
  const [bookingsData, setBookingsData] = useState([]);
  const [bookingLoading, setBookingLoading] = useState(true);

  const router = useRouter();

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  const formatDate = (date) => {
    if (!date) return "Not Selected";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  /* ✅ AUTH CHECK */
  useEffect(() => {
    checkAuth();
  }, []);

  /* ✅ PROFILE FETCH */
  const fetchBookings = async () => {
    try {
      const response = await fetch(
        "https://trip-8-backend.vercel.app/api/booking/all",
      );

      const data = await response.json();

      if (response.ok && data.success) {
        setBookingsData(data.bookings || []);
      }
    } catch (error) {
      console.log("Booking Fetch Error:", error);
    } finally {
      setBookingLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  /* ✅ FETCH ALL BOOKINGS */
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await fetch(
          "https://trip-8-backend.vercel.app/api/booking/all",
        );

        const data = await response.json();

        if (response.ok && data.success) {
          setBookingsData(data.bookings || []);
        }
      } catch (error) {
        console.log("Booking Fetch Error:", error);
      } finally {
        setBookingLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchBookings();
    setRefreshing(false);
  };

  /* ✅ FILTER BOOKINGS */
  const filteredBookings = bookingsData.filter((b) => {
    if (activeTab === "Upcoming") return b.status !== "cancelled";
    if (activeTab === "Completed") return b.status === "booked";
    if (activeTab === "Cancelled") return b.status === "cancelled";
    if (activeTab === "Ongoing") return b.status === "Ongoing";
    return true;
  });

  /* ✅ LOADER */
  if (!fontsLoaded || isLoading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#2979FF" />
      </View>
    );
  }

  const handleNotification = () => {
    router.push("../screens/notification/notificationsScreen");
  };

  /* ✅ CARD */
  const renderCard = (booking, isCancelled = false) => (
    <TouchableOpacity
      key={booking._id}
      style={styles.card}
      activeOpacity={0.8}
      onPress={() =>
        router.push({
          pathname: "../screens/bookings/bookingDetailScreen",
          params: { id: booking._id },
        })
      }
    >
      <View style={styles.topInfoRow}>
        <View>
          <Text style={[styles.infoLabel, isCancelled && styles.cancelText]}>
            Quoted Price(₹)
          </Text>
          <Text style={[styles.infoValue, isCancelled && styles.cancelText]}>
            {booking.estimatedPrice?.min || 0} —{" "}
            {booking.estimatedPrice?.max || 0}
          </Text>
        </View>
      </View>

      <View style={styles.detailRow}>
        <Text style={styles.detailLabel}>Start Date</Text>
        <Text style={styles.detailValue}>
          {formatDate(booking.itinerary?.tripStartDate)}
        </Text>
      </View>

      <View style={[styles.dashed, isCancelled && styles.cancelBorder]} />

      <View style={styles.routeRow}>
        <View style={styles.routeBlock}>
          <Text style={styles.smallLabel}>From</Text>
          <Text style={styles.city}>{booking.pickupLocation || "N/A"}</Text>
        </View>

        <View style={styles.durationBlock}>
          <Text style={styles.travelTime}>
            {booking.days || 0}D / {booking.nights || 0}N
          </Text>
        </View>

        <View style={[styles.routeBlock, { alignItems: "flex-end" }]}>
          <Text style={styles.smallLabel}>To</Text>
          <Text style={styles.city}>{booking.dropLocation || "N/A"}</Text>
        </View>
      </View>

     <View style={styles.detailsBox}>
  <View style={styles.detailRow}>
    <Text style={styles.detailLabel}>Guests</Text>
    <Text style={styles.detailValue}>
      {(booking.travellers?.adults || 0) +
        (booking.travellers?.children || 0)}{" "}
      Person
    </Text>
  </View>

  <View style={styles.detailRow}>
    <Text style={styles.detailLabel}>Car</Text>
    <Text style={styles.detailValue}>{booking.vehicleType || "N/A"}</Text>
  </View>

  <View style={styles.detailRow}>
    <Text style={styles.detailLabel}>Driving Type</Text>
    <Text style={styles.detailValue}>{booking.packageType || "N/A"}</Text>
  </View>

  <View style={styles.detailRow}>
    <Text style={styles.detailLabel}>Days</Text>
    <Text style={styles.detailValue}>{booking.days || 0}</Text>
  </View>

  {/* ✅ START DATE (FINAL FIX) */}
  <View style={styles.detailRow}>
    <Text style={styles.detailLabel}>Start Date</Text>
    <Text style={styles.detailValue}>
      {formatDate(booking?.itinerary?.tripStartDate)}
    </Text>
  </View>
</View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          {user ? (
            <Text style={styles.greeting}>Good Morning, {user.name}</Text>
          ) : (
            <TouchableOpacity onPress={() => router.push("/auth/login")}>
              <Text style={styles.loginText}>Login</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            onPress={handleNotification}
            style={styles.notificationButton}
          >
            <Text style={styles.notificationIcon}>🔔</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.tabContainer}>
        {["Upcoming", "Ongoing", "Completed", "Cancelled"].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tabButton,
              activeTab === tab &&
                (tab === "Cancelled"
                  ? styles.activeTabButtonCancelled
                  : styles.activeTabButton),
            ]}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        style={styles.body}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {bookingLoading ? (
          <ActivityIndicator size="large" color="#2979FF" />
        ) : filteredBookings.length === 0 ? (
          <Text style={{ textAlign: "center", marginTop: 20 }}>
            No bookings found
          </Text>
        ) : (
          filteredBookings.map((booking) =>
            renderCard(booking, activeTab === "Cancelled"),
          )
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },

  header: { paddingTop: 50, paddingHorizontal: 20, paddingBottom: 20 },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  greeting: { fontSize: 24, color: "#1F2937", fontFamily: "Inter_700Bold" },
  loginText: { fontSize: 18, color: "#2979FF", fontFamily: "Inter_700Bold" },

  notificationButton: { padding: 8 },
  notificationIcon: { fontSize: 20 },

  tabContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 20,
  },

  tabButton: {
    flex: 1,
    paddingVertical: 14,
    marginHorizontal: 4,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2979FF",
    borderRadius: 8,
  },

  activeTabButton: { backgroundColor: "#2979FF" },
  activeTabButtonCancelled: {
    backgroundColor: "#DC3545",
    borderColor: "#DC3545",
  },

  tabText: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
    color: "#2979FF",
  },

  activeTabText: { color: "#FFFFFF" },

  body: { paddingHorizontal: 20 },

  card: {
    backgroundColor: "#EAF6FF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 20,
  },

  infoLabel: { fontSize: 12, color: "#2979FF" },
  infoValue: { fontSize: 16, color: "#2979FF", fontFamily: "Inter_700Bold" },

  dashed: {
    borderBottomWidth: 1,
    borderStyle: "dashed",
    borderColor: "#2979FF",
    marginVertical: 12,
  },

  routeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  routeBlock: { width: "40%" },
  durationBlock: { width: "20%", alignItems: "center" },

  city: {
    fontSize: 20,
    color: "#16344A",
    fontFamily: "Inter_700Bold",
  },

  travelTime: { fontSize: 11, color: "#B0C8D6" },

  detailsBox: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
  },

  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },

  detailLabel: { fontSize: 13, color: "#8299AA" },
  detailValue: { fontSize: 14, color: "#213B4A" },

  smallLabel: { fontSize: 12, color: "#8299AA" },

  cancelText: { color: "#E43434" },
  cancelBorder: { borderColor: "#E43434" },
});
