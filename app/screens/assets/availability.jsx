import { useAuthStore } from '@/store/authStore';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Text,
  Image,
  Alert
} from 'react-native';

const BASE_URL = 'https://trip-8-backend.vercel.app/api';

export default function AvailabilityScreen() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const [cars, setCars] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);

  const [history, setHistory] = useState([]);

  const { token } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (token) {
      fetchCars();
      fetchHistory();
    }
  }, [token]);

  const fetchCars = async () => {
    try {
      const res = await fetch(`${BASE_URL}/assets/my-cars`, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      console.log('CARS:', data);

      if (!res.ok) {
        console.log('Cars API Error:', data.message);
        return;
      }

      setCars(data);

      if (data.length > 0) {
        setSelectedCar(data[0]);
      }
    } catch (error) {
      console.log('Cars Error:', error);
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await fetch(`${BASE_URL}/assets/history`, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      console.log('HISTORY:', data);

      if (!res.ok) {
        console.log('History API Error:', data.message);
        return;
      }

      setHistory(data);
    } catch (error) {
      console.log('History Error:', error);
    }
  };

  const generateDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const totalDays = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();

    let days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push({ id: `empty-${i}`, empty: true });
    }

    for (let i = 1; i <= totalDays; i++) {
      const date = new Date(year, month, i);
      const dateString = date.toISOString().split('T')[0];

      days.push({
        id: dateString,
        day: i,
        dateString,
      });
    }

    return days;
  };

  const handleDayPress = dateString => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(dateString);
      setEndDate(null);
      return;
    }

    if (dateString < startDate) {
      setStartDate(dateString);
      return;
    }

    setEndDate(dateString);
  };

  const isSelected = dateString => {
    if (!startDate) return false;

    if (startDate && !endDate) {
      return dateString === startDate;
    }

    return dateString >= startDate && dateString <= endDate;
  };

  const changeMonth = direction => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const handleBlockDates = async () => {
    if (!startDate || !endDate || !selectedCar) {
      alert('Select date range');
      return;
    }

    try {
      const res = await fetch(`${BASE_URL}/assets/block`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          assetId: selectedCar._id,
          startDate,
          endDate,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      fetchHistory();
      handleReset();
    } catch (error) {
      console.log('Block Error:', error);
    }
  };

  const handleReset = () => {
    setStartDate(null);
    setEndDate(null);
  };

  const deleteHistory = async item => {
    Alert.alert(
      "Delete Block",
      "Remove this availability block?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await fetch(`${BASE_URL}/assets/${item.assetId}/${item.blockId}`, {
                method: 'DELETE',
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              });

              fetchHistory();
            } catch (error) {
              console.log('Delete Error:', error);
            }
          },
        },
      ]
    );
  };

  const days = generateDays();

  /* ✅ EMPTY STATE */
  if (cars.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.noCarsText}>Car details not available</Text>

        <TouchableOpacity
          style={styles.addCarButton}
          onPress={() => router.push('/(tabs)/assets')}
        >
          <Text style={styles.addCarText}>Add Car</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!selectedCar) {
    return (
      <View style={styles.center}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name='arrow-back' size={24} color='#0B223C' />
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.title}>Manage Availability</Text>
          <Text style={styles.subtitle}>
            Control your car bookings & schedule
          </Text>
        </View>

        {/* ✅ CAR LIST */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {cars.map(item => (
            <TouchableOpacity
              key={item._id}
              style={[
                styles.carChip,
                selectedCar._id === item._id && styles.selectedCarChip,
              ]}
              onPress={() => setSelectedCar(item)}
            >
              <Text
                style={[
                  styles.carChipText,
                  selectedCar._id === item._id && styles.selectedCarText,
                ]}
              >
                {item.carName}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ✅ CALENDAR */}
        <View style={styles.calendarCard}>
          <View style={styles.monthRow}>
            <TouchableOpacity onPress={() => changeMonth(-1)}>
              <Ionicons name='chevron-back' size={22} />
            </TouchableOpacity>

            <Text style={styles.monthText}>
              {currentDate.toLocaleString('default', { month: 'long' })}{' '}
              {currentDate.getFullYear()}
            </Text>

            <TouchableOpacity onPress={() => changeMonth(1)}>
              <Ionicons name='chevron-forward' size={22} />
            </TouchableOpacity>
          </View>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
            {days.map(item => {
              if (item.empty) return <View key={item.id} style={styles.dayBox} />;

              const selected = isSelected(item.dateString);

              return (
                <TouchableOpacity
                  key={item.id}
                  style={[styles.dayBox, selected && styles.selectedDay]}
                  onPress={() => handleDayPress(item.dateString)}
                >
                  <Text style={[styles.dayText, selected && styles.selectedText]}>
                    {item.day}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* ✅ DATES */}
        <View style={styles.selectionCard}>
          <View>
            <Text style={styles.label}>Start</Text>
            <Text style={styles.value}>{startDate || '--'}</Text>
          </View>

          <View>
            <Text style={styles.label}>End</Text>
            <Text style={styles.value}>{endDate || '--'}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleBlockDates}>
          <Text style={styles.buttonText}>Block Dates</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
          <Text style={styles.resetText}>Reset</Text>
        </TouchableOpacity>

        {/* ✅ HISTORY */}
        {history.length > 0 && (
          <View style={styles.historyContainer}>
            <Text style={styles.historyTitle}>Availability History</Text>

            {history.map(item => (
              <View key={item.blockId} style={styles.historyCard}>
                <Image source={{ uri: item.imageUrl }} style={styles.historyImage} />

                <View style={{ flex: 1 }}>
                  <Text style={styles.historyCar}>{item.carName}</Text>
                  <Text style={styles.historyDates}>
                    {item.startDate} → {item.endDate}
                  </Text>
                </View>

                <TouchableOpacity onPress={() => deleteHistory(item)}>
                  <Ionicons name='trash-outline' size={20} color='red' />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingTop: 50,
    paddingHorizontal: 16,
  },

  header: { marginBottom: 18 },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0B223C',
  },

  subtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
  },

  carChip: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 22,
    marginRight: 10,
    elevation: 2,
  },

  selectedCarChip: { backgroundColor: '#3B82F6' },

  carChipText: {
    fontSize: 13,
    color: '#0B223C',
    fontWeight: '500',
  },

  selectedCarText: { color: '#FFFFFF' },

  calendarCard: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 18,
    elevation: 3,
    marginTop: 12,
  },

  monthRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  monthText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0B223C',
  },

  dayBox: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 4,
    borderRadius: 12,
  },

  selectedDay: { backgroundColor: '#3B82F6' },

  dayText: {
    fontSize: 14,
    color: '#0B223C',
  },

  selectedText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  selectionCard: {
    marginTop: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 18,
    elevation: 3,
  },

  label: {
    fontSize: 12,
    color: '#64748B',
  },

  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0B223C',
    marginTop: 4,
  },

  button: {
    marginTop: 18,
    backgroundColor: '#3B82F6',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 2,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },

  resetButton: {
    marginTop: 10,
    alignItems: 'center',
  },

  resetText: {
    color: '#3B82F6',
    fontWeight: '600',
  },

  historyContainer: {
    marginTop: 25,
  },

  historyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0B223C',
    marginBottom: 10,
  },

  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 2,
  },

  historyImage: {
    width: 50,
    height: 50,
    borderRadius: 10,
    marginRight: 10,
  },

  historyCar: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0B223C',
  },

  historyDates: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 3,
  },

  /* EMPTY STATE */
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },

  noCarsText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0B223C',
    marginBottom: 12,
  },

  addCarButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 12,
  },

  addCarText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});