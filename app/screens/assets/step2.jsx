import {
  Inter_400Regular,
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
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { useAuthStore } from '@/store/authStore';

export default function PriceStep() {
  const router = useRouter();
  const BASE_URL = 'https://trip-8-backend.vercel.app/api';
  const { carData, assetId } = useLocalSearchParams();
  const { token } = useAuthStore();
  let parsedCar = { carName: '' };

  try {
    if (carData) {
      parsedCar = JSON.parse(carData);
    }
  } catch (error) {
    console.log('❌ PARSE ERROR:', error);
  }

  const [pricing, setPricing] = useState({
    '1-2': '',
    '3-5': '',
    '6-10': '',
    '10+': '',
  });

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  if (!fontsLoaded) return <Text>Loading...</Text>;

  const handleChange = (key, value) => {
    setPricing(prev => ({ ...prev, [key]: value }));
  };

  const handleFinish = async () => {
    try {
      if (!token) {
        alert('Login expired. Please login again.');
        return;
      }

      if (!assetId) {
        alert('Asset ID missing');
        return;
      }

      const response = await fetch(`${BASE_URL}/assets/pricing`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          assetId,
          pricing,
        }),
      });

      const rawText = await response.text();

      console.log('✅ STATUS:', response.status);
      console.log('✅ RAW RESPONSE:', rawText);

      if (!rawText) {
        alert('Empty server response');
        return;
      }

      const data = JSON.parse(rawText);

      console.log('✅ PARSED RESPONSE:', data);

      if (data.success) {
        router.push('./final');
      } else {
        alert(data.message || 'Failed to save pricing');
      }
    } catch (error) {
      console.log('❌ PRICING SAVE ERROR:', error);
      alert('Failed to save pricing');
    }
  };

  const pricingTiers = [
    { label: '1–2 Days', key: '1-2' },
    { label: '3–5 Days', key: '3-5' },
    { label: '6–10 Days', key: '6-10' },
    { label: '10+ Days', key: '10+' },
  ];

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <View style={styles.container}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name='arrow-back' size={24} color='#0B223C' />
        </TouchableOpacity>

        <Text style={styles.title}>Set Pricing</Text>

        <View style={styles.carCard}>
          <Text style={styles.carLabel}>Vehicle</Text>
          <Text style={styles.carName}>{parsedCar.carName || 'Your Vehicle'}</Text>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps='handled'>
          {pricingTiers.map(tier => (
            <View key={tier.key} style={styles.priceCard}>
              <Text style={styles.day}>{tier.label}</Text>

              <View style={styles.inputWrapper}>
                <Text style={styles.currency}>₹</Text>

                <TextInput
                  style={styles.input}
                  placeholder='Enter price per day'
                  keyboardType='numeric'
                  value={pricing[tier.key]}
                  onChangeText={value => handleChange(tier.key, value)}
                />
              </View>
            </View>
          ))}
        </ScrollView>

        <TouchableOpacity style={styles.button} onPress={handleFinish}>
          <Text style={styles.buttonText}>Finish Upload</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FB',
    paddingHorizontal: 16,
    paddingTop: 29,
  },

  title: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#0B223C',
    marginBottom: 16,
  },

  carCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,

    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 2,
  },

  carLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontFamily: 'Inter_400Regular',
  },

  carName: {
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
    color: '#0B223C',
    marginTop: 2,
  },

  priceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,

    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 1,
  },

  day: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#0B223C',
    marginBottom: 10,
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',

    borderWidth: 1,
    borderColor: '#EEF0F4',
    borderRadius: 12,
    backgroundColor: '#FAFBFC',

    height: 52,
    paddingHorizontal: 14,
  },

  currency: {
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
    color: '#2979FF',
    marginRight: 6,
  },

  input: {
    flex: 1,
    fontFamily: 'Inter_600SemiBold',
    fontSize: 15,
    color: '#0B223C',
  },

  button: {
    backgroundColor: '#007BFF',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,

    shadowColor: '#007BFF',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 5,
  },

  buttonText: {
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
  },
});
