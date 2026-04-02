import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from '@expo-google-fonts/inter';

import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';

import { Dropdown } from 'react-native-element-dropdown';
import { useAuthStore } from '@/store/authStore';

export default function Step1() {
  const BASE_URL = 'https://trip-8-backend.vercel.app/api';
  const router = useRouter();
  const { assetId } = useLocalSearchParams(); // ✅ From previous screen
  const { token } = useAuthStore(); // ✅ Zustand token

  const [selectedCar, setSelectedCar] = useState(null);
  const [year, setYear] = useState('');
  const [loading, setLoading] = useState(false);

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  if (!fontsLoaded) return null;

  const carOptions = [
    { label: 'Swift Dzire', value: 'Swift Dzire' },
    { label: 'Ertiga', value: 'Ertiga' },
    { label: 'Innova Crysta', value: 'Innova Crysta' },
    { label: 'Hyundai Creta', value: 'Hyundai Creta' },
    { label: 'Tempo Traveller', value: 'Tempo Traveller' },
  ];

  const handleNext = async () => {
    try {
      if (!selectedCar || !year) {
        alert('Please select car and enter year');
        return;
      }

      if (!assetId) {
        alert('Asset ID missing');
        return;
      }

      if (!token) {
        alert('Login expired. Please login again.');
        return;
      }

      setLoading(true);

      console.log('🚀 SENDING:', {
        assetId,
        carName: selectedCar,
        yearModel: year,
      });

      const response = await fetch(`${BASE_URL}/assets/cardetails`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          assetId: assetId,
          carName: selectedCar,
          yearModel: year,
        }),
      });

      /* ✅ CRASH-PROOF RESPONSE HANDLING */
      const rawText = await response.text();

      console.log('✅ STATUS:', response.status);
      console.log('✅ RAW RESPONSE:', rawText);

      let data;

      try {
        data = JSON.parse(rawText);
      } catch (err) {
        console.log('❌ SERVER RETURNED NON JSON:', rawText);
        alert('Server Error:\n' + rawText);
        return;
      }

      console.log('✅ PARSED RESPONSE:', data);

      if (data.success) {
        router.push({
          pathname: './step2',
          params: { assetId }, // ✅ Pass again
        });
      } else {
        alert(data.message || 'Failed to save details');
      }
    } catch (error) {
      console.log('❌ DETAIL SAVE ERROR:', error);
      alert('Network error. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name='arrow-back' size={24} color='#0B223C' />
        </TouchableOpacity>

        <Text style={styles.title}>Upload Car Details</Text>
        <Text style={styles.subtitle}>Select vehicle and confirm specifications</Text>

        <View style={styles.card}>
          <Input label='Select Car'>
            <Dropdown
              style={styles.dropdown}
              data={carOptions}
              labelField='label'
              valueField='value'
              placeholder='Choose car'
              value={selectedCar}
              onChange={item => setSelectedCar(item.value)}
            />
          </Input>

          <Input label='Year of Model'>
            <TextInput
              style={styles.textInput}
              placeholder='2022'
              keyboardType='numeric'
              value={year}
              onChangeText={setYear}
            />
          </Input>
        </View>

        <TouchableOpacity style={styles.nextButton} onPress={handleNext} disabled={loading}>
          {loading ? (
            <ActivityIndicator color='white' />
          ) : (
            <Text style={styles.nextButtonText}>Continue</Text>
          )}
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

/* Reusable */

const Input = ({ label, children }) => (
  <View style={{ marginBottom: 18 }}>
    <Text style={styles.label}>{label}</Text>
    {children}
  </View>
);

/* Styles */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FB',
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#0B223C',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#6B7280',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    elevation: 3,
  },
  label: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    color: '#4B5563',
    marginBottom: 6,
  },
  textInput: {
    height: 54,
    borderWidth: 1,
    borderColor: '#EEF0F4',
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: '#FAFBFC',
    fontFamily: 'Inter_400Regular',
  },
  dropdown: {
    height: 54,
    borderWidth: 1,
    borderColor: '#EEF0F4',
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: '#FAFBFC',
  },
  nextButton: {
    backgroundColor: '#007BFF',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 22,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
  },
});
