import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Image,
  Linking,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");
export default function PaymentStatusCard() {
  const router = useRouter();

  const rawId = useLocalSearchParams().id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;
  const [refreshing, setRefreshing] = useState(false);
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isTripOpen, setIsTripOpen] = useState(true);
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  const itineraryDays =
    booking?.generatedItinerary?.days ||
    booking?.itinerary?.generatedItinerary?.days ||
    [];

  const handleCall = (phone) => {
    Linking.openURL(`tel:${phone}`);
  };

  useEffect(() => {
    if (itineraryDays.length > 0 && activeDayIndex >= itineraryDays.length) {
      setActiveDayIndex(0);
    }
  }, [itineraryDays]);
  const fetchBooking = async () => {
    if (!id) return;

    try {
      const response = await fetch(
        `https://trip-8-backend.vercel.app/api/booking/all/${id}`,
      );

      const data = await response.json();

      if (response.ok && data.success) {
        setBooking(data.booking);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!id) return;
    fetchBooking();
  }, [id]);

  if (!fontsLoaded || loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#2979FF" />
      </View>
    );
  }

  if (!booking) {
    return (
      <View style={styles.loader}>
        <Text>No Booking Found</Text>
      </View>
    );
  }
  const onRefresh = async () => {
    setRefreshing(true);
    setLoading(true); // 👈 important for loader reset
    await fetchBooking();
    setRefreshing(false);
  };

  const handleAccept = async () => {
    try {
      const response = await fetch(
        `https://trip-8-backend.vercel.app/api/booking/accept/${id}`,
        {
          method: "PUT",
        },
      );

      const data = await response.json();

      if (data.success) {
        setBooking(data.booking); // update UI instantly
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleCancel = async () => {
    try {
      const response = await fetch(
        `https://trip-8-backend.vercel.app/api/booking/cancel/${id}`,
        {
          method: "PUT",
        },
      );

      const data = await response.json();

      if (data.success) {
        setBooking(data.booking);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.container}>
        {/* HEADER */}
        <View style={styles.backRow}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={22} color="#15202B" />
          </TouchableOpacity>
        </View>

        <Text style={styles.screenTitle}>Booking Details</Text>

        {/* PAYMENT */}
        <View style={styles.paymentCard}>
          <Text style={styles.cardTitle}>Payment Status</Text>
          <View style={styles.divider} />

          <View style={styles.row}>
            <View style={styles.column}>
              <Text style={styles.label}>Advance Payment</Text>
              <Text style={styles.value}>₹ 1000</Text>
            </View>

            <View style={styles.column}>
              <Text style={styles.label}>Pending Payment</Text>
              <Text style={styles.value}>
                ₹{(booking.estimatedPrice?.max || 0) - 500}
              </Text>
            </View>
          </View>
        </View>

        {/* HERO CARD */}
        <View style={styles.tripCard}>
          <Text style={styles.infoValue}>
            ₹{booking.estimatedPrice?.min} — ₹{booking.estimatedPrice?.max}
          </Text>

          <View style={styles.routeRow}>
            <View>
              <Text style={styles.smallLabel}>Pickup</Text>
              <Text style={styles.city}>{booking.pickupLocation}</Text>
            </View>

            <View>
              <Text style={styles.smallLabel}>Drop</Text>
              <Text style={styles.city}>{booking.dropLocation}</Text>
            </View>
          </View>

          <Text style={styles.travelTime}>
            {booking.days}D / {booking.nights}N
          </Text>

          <View style={styles.detailsBox}>
            <View style={styles.detailRow}>
              <Text>Guests</Text>
              <Text>
                {(booking.travellers?.adults || 0) +
                  (booking.travellers?.children || 0)}
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Text>Car</Text>
              <Text>{booking.vehicleType}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text>Package</Text>
              <Text>{booking.packageType}</Text>
            </View>
          </View>
        </View>

        {/* USER */}
        <View style={styles.travelerCard}>
          <View style={styles.leftSection}>
            <Image
              source={{ uri: "https://via.placeholder.com/100" }}
              style={styles.avatar}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{booking.user?.name}</Text>
            </View>
          </View>
        </View>

        {/* OVERVIEW */}
        <TouchableOpacity
          style={styles.pricingHeader}
          onPress={() => setIsTripOpen(!isTripOpen)}
        >
          <Text style={styles.title}>Trip Overview</Text>
          <Ionicons
            name={isTripOpen ? "chevron-up" : "chevron-down"}
            size={18}
          />
        </TouchableOpacity>

        {isTripOpen && (
          <View style={styles.card}>
            <Text>Destination: {booking.destination}</Text>
            <Text>Status: {booking.status}</Text>
            <Text>Hotel: {booking.hotelCategory}</Text>
          </View>
        )}

        <View style={styles.itineraryContainer}>
          <Text style={styles.itineraryTitle}>Itinerary Details</Text>

          {/* DAY TABS */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginBottom: 10 }}
          >
            {itineraryDays.map((day, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setActiveDayIndex(index)}
                style={{
                  paddingVertical: 8,
                  paddingHorizontal: 16,
                  borderRadius: 20,
                  marginRight: 8,
                  backgroundColor:
                    activeDayIndex === index ? "#2979FF" : "#E5E7EB",
                }}
              >
                <Text
                  style={{
                    color: activeDayIndex === index ? "#fff" : "#000",
                    fontFamily: "Inter_600SemiBold",
                  }}
                >
                  Day {day.day || index + 1}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* SELECTED DAY CONTENT */}
          {itineraryDays[activeDayIndex] && (
            <View style={styles.dayCard}>
              <Text style={styles.dayHeading}>
                {itineraryDays[activeDayIndex].title ||
                  `Day ${activeDayIndex + 1}`}
              </Text>

              <Text style={styles.dayDescription}>
                {itineraryDays[activeDayIndex].description || "No description"}
              </Text>

              {/* TIMELINE */}
              <View style={{ marginTop: 12 }}>
                {Array.isArray(itineraryDays[activeDayIndex].timeline) &&
                itineraryDays[activeDayIndex].timeline.length > 0 ? (
                  itineraryDays[activeDayIndex].timeline.map((activity, i) => (
                    <View key={i} style={styles.timelineRow}>
                      <Text style={styles.timeText}>
                        {activity.time || "--:--"}
                      </Text>

                      <View style={styles.timelineContent}>
                        <Text style={styles.activityTitle}>
                          {activity.title || "Activity"}
                        </Text>

                        <Text style={styles.activityLocation}>
                          📍 {activity.location || "Unknown"}
                        </Text>

                        {activity.notes && (
                          <Text style={styles.activityNotes}>
                            {activity.notes}
                          </Text>
                        )}
                      </View>
                    </View>
                  ))
                ) : (
                  <Text style={styles.emptyText}>No activities added</Text>
                )}
              </View>
            </View>
          )}
        </View>
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.actionBtn, styles.acceptBtn]}
            onPress={handleAccept}
          >
            <Text style={styles.actionText}>Accept</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionBtn, styles.cancelBtn]}
            onPress={handleCancel}
          >
            <Text style={styles.actionText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

/* ================= CLEAN STYLES ================= */

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },

  loader: { flex: 1, justifyContent: "center", alignItems: "center" },

  screenTitle: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    marginBottom: 10,
  },

  paymentCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    elevation: 3,
    marginTop: 10,
  },

  cardTitle: { fontFamily: "Inter_700Bold" },

  divider: { height: 1, backgroundColor: "#ddd", marginVertical: 10 },

  row: { flexDirection: "row", justifyContent: "space-between" },

  column: { flex: 1 },

  label: { fontSize: 12, color: "#6B7280" },

  value: { fontSize: 18, fontFamily: "Inter_700Bold" },

  tripCard: {
    backgroundColor: "#2979FF",
    padding: 16,
    borderRadius: 20,
    marginTop: 16,
  },

  infoValue: {
    color: "#fff",
    fontSize: 18,
    fontFamily: "Inter_700Bold",
  },

  routeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  city: { color: "#fff", fontFamily: "Inter_700Bold" },

  smallLabel: { color: "#E3F2FD", fontSize: 12 },

  travelTime: {
    marginTop: 10,
    color: "#E3F2FD",
    fontSize: 12,
  },

  detailsBox: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 10,
    marginTop: 12,
  },

  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 5,
  },

  travelerCard: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 16,
    marginTop: 16,
    elevation: 2,
  },

  leftSection: { flexDirection: "row", alignItems: "center", gap: 10 },

  avatar: { width: 50, height: 50, borderRadius: 25 },

  name: { fontFamily: "Inter_700Bold" },

  role: { fontSize: 12, color: "#6B7280" },

  pricingHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  title: { fontFamily: "Inter_700Bold" },

  card: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 16,
    marginTop: 10,
  },

  itineraryContainer: { marginTop: 20 },

  itineraryTitle: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    marginBottom: 10,
  },

  dayCard: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 2,
  },

  dayHeader: { flexDirection: "row", gap: 10 },

  dayNumberBox: {
    backgroundColor: "#2979FF",
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },

  dayNumber: { color: "#fff", fontFamily: "Inter_700Bold" },

  dayHeading: { fontFamily: "Inter_700Bold" },

  dayDescription: { fontSize: 12, color: "#6B7280" },

  timelineRow: {
    backgroundColor: "#F9FAFB",
    padding: 10,
    borderRadius: 10,
    marginTop: 8,
  },

  timeText: { fontSize: 12, fontFamily: "Inter_700Bold" },

  timelineContent: { marginTop: 4 },

  activityTitle: { fontSize: 12, fontFamily: "Inter_600SemiBold" },

  activityLocation: { fontSize: 11, color: "#6B7280" },

  emptyText: { fontSize: 12, color: "#9CA3AF" },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  actionBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginHorizontal: 5,
  },

  acceptBtn: {
    backgroundColor: "#22C55E", // green
  },

  cancelBtn: {
    backgroundColor: "#EF4444", // red
  },

  actionText: {
    color: "#fff",
    fontFamily: "Inter_700Bold",
  },
  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 4,
  },

  callBtn: {
    backgroundColor: "#22C55E",
    padding: 8,
    borderRadius: 20,
  },
});
