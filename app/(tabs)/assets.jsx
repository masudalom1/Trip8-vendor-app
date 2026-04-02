import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View, Alert } from 'react-native';

import { useAuthStore } from '../../store/authStore';

import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from '@expo-google-fonts/inter';

const BASE_URL = 'https://trip-8-backend.vercel.app/api';

export default function AssetsScreen() {
  const [imageUri, setImageUri] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [assets, setAssets] = useState([]);
  
  

  const router = useRouter();
  const { token } = useAuthStore();

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  /* ✅ FETCH USER ASSETS */
  useEffect(() => {
    if (token) {
      fetchAssets();
    }
  }, [token]);

  const fetchAssets = async () => {
    try {
      if (!token) return;

      const response = await fetch(`${BASE_URL}/assets`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const rawText = await response.text();

      console.log('✅ ASSETS:', rawText);

      if (!rawText) return;

      const data = JSON.parse(rawText);

      if (data.success) {
        setAssets(data.data);
      }
    } catch (error) {
      console.log('❌ FETCH ASSETS ERROR:', error);
    }
  };

  /* ✅ DELETE ASSET */
  const handleDeleteAsset = assetId => {
    Alert.alert('Delete Vehicle', 'Are you sure you want to delete this vehicle?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteAsset(assetId),
      },
    ]);
  };

  const deleteAsset = async assetId => {
    try {
      const res = await fetch(`${BASE_URL}/assets/${assetId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        Alert.alert('Error', data.message);
        return;
      }

      fetchAssets();
    } catch (error) {
      console.log('DELETE ERROR:', error);
    }
  };

  /* ✅ Image Picker */
  const handlePickImage = async () => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permissionResult.granted) {
        alert('Permission to access gallery is required!');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.3,
        allowsEditing: true,
      });

      if (!result.canceled && result.assets?.length > 0) {
        setImageUri(result.assets[0].uri);
      }
    } catch (error) {
      console.log('Image pick error:', error);
    }
  };

  /* ✅ Upload Function */
  const uploadImageToBackend = async () => {
    if (!imageUri) return null;

    if (!token) {
      alert('Login expired. Please login again.');
      return null;
    }

    const formData = new FormData();

    formData.append('file', {
      uri: imageUri,
      name: 'asset.jpg',
      type: 'image/jpeg',
    });

    try {
      const response = await fetch(`${BASE_URL}/assets/upload`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const rawText = await response.text();

      console.log('UPLOAD STATUS:', response.status);
      console.log('UPLOAD RESPONSE:', rawText);

      if (!rawText || !rawText.startsWith('{')) {
        alert(rawText || 'Upload failed');
        return null;
      }

      return JSON.parse(rawText);
    } catch (error) {
      console.log('Upload Error:', error);
      return null;
    }
  };

  /* ✅ Continue Button */
  const handleNext = async () => {
    if (!imageUri) {
      alert('Please upload an image first!');
      return;
    }

    try {
      setUploading(true);

      const uploadResult = await uploadImageToBackend();

      if (!uploadResult?.success) {
        alert(uploadResult?.message || 'Upload failed');
        return;
      }

      router.push({
        pathname: '../screens/assets/step',
        params: {
          imageUri: uploadResult.imageUrl,
          assetId: uploadResult.assetId,
        },
      });
    } finally {
      setUploading(false);
    }
  };

  if (!fontsLoaded) {
    return <Text style={{ padding: 20 }}>Loading...</Text>;
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.backRow}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconPlaceholder}>
          <Ionicons name='arrow-back' size={22} color='#15202B' />
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>Assets</Text>

      <View style={styles.uploadContainer}>
        <Text style={styles.uploadTitle}>Upload Assets</Text>

        <TouchableOpacity style={styles.uploadBox} onPress={handlePickImage}>
          <Ionicons name='image-outline' size={42} color='#007BFF' />

          <Text style={styles.dragText}>
            Upload Image or <Text style={styles.browserText}>Browse</Text>
          </Text>

          {imageUri && (
            <View style={styles.imagePreviewContainer}>
              <Image source={{ uri: imageUri }} style={styles.previewImage} />
            </View>
          )}
        </TouchableOpacity>

        {imageUri && (
          <TouchableOpacity style={styles.continueButton} onPress={handleNext}>
            <Text style={styles.continueText}>{uploading ? 'Uploading...' : 'Continue'}</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* ✅ VEHICLES LIST */}
      <View style={styles.uploadedSection}>
        <Text style={styles.uploadedTitle}>Your Vehicles</Text>

        {assets.length === 0 ? (
          <Text style={{ marginTop: 10 }}>No vehicles uploaded yet</Text>
        ) : (
          assets.map(asset => (
            <TouchableOpacity
              key={asset._id}
              style={styles.card}
            >
              <View style={styles.cardHeader}>
                <View>
                  <Text style={styles.cardTitle}>{asset.carName || 'Unnamed Vehicle'}</Text>

                  <Text style={styles.cardDesc}>Model Year: {asset.yearModel || 'N/A'}</Text>

                  <Text style={styles.cardDesc}>1–2 Days: ₹{asset.pricing?.['1-2'] || '-'}</Text>

                  <Text style={styles.cardDesc}>3–5 Days: ₹{asset.pricing?.['3-5'] || '-'}</Text>

                  <Text style={styles.cardDesc}>6–10 Days: ₹{asset.pricing?.['6-10'] || '-'}</Text>

                  <Text style={styles.cardDesc}>10+ Days: ₹{asset.pricing?.['10+'] || '-'}</Text>
                </View>

                <View>
                  <Image source={{ uri: asset.imageUrl }} style={styles.image} />

                  {/* ✅ DELETE BUTTON */}
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleDeleteAsset(asset._id)}
                  >
                    <Ionicons name='trash-outline' size={14} color='#D11A2A' />
                    <Text style={styles.deleteText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 21,
  },

  backRow: {
    flexDirection: 'row',
  },

  iconPlaceholder: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },

  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  titleBlock: {
    flex: 1,
  },

  title: {
    fontSize: 24,
    color: '#263238',
    fontFamily: 'Inter_700Bold',
  },

  iconWrapper: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },

  uploadContainer: {
    marginTop: 20,
  },

  uploadTitle: {
    fontSize: 20,
    fontFamily: 'Inter_600SemiBold',
    color: '#0B223C',
    marginBottom: 10,
  },

  uploadRow: {
    flexDirection: 'row',
  },

  uploadBox: {
    flex: 1,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#D9E0E8',
    borderRadius: 12,
    backgroundColor: '#F9FBFF',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },

  dragText: {
    fontSize: 15,
    fontFamily: 'Inter_500Medium',
    color: '#007BFF',
    marginTop: 10,
  },

  browserText: {
    textDecorationLine: 'underline',
  },

  infoText: {
    fontSize: 13,
    textAlign: 'center',
    fontFamily: 'Inter_400Regular',
    color: '#6C7A92',
    marginTop: 6,
    lineHeight: 18,
  },

  imagePreviewContainer: {
    marginTop: 16,
  },

  previewImage: {
    width: 120,
    height: 90,
    borderRadius: 10,
  },

  continueButton: {
    marginTop: 16,
    alignSelf: 'center',
    backgroundColor: '#007BFF',
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 10,
    elevation: 4,
  },

  continueText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
  },

  uploadedSection: {
    marginTop: 28,
    marginBottom: 50,
  },

  uploadedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  uploadedTitle: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
    color: '#0B223C',
  },

  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DDE2E9',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },

  dropdownText: {
    fontSize: 15,
    fontFamily: 'Inter_500Medium',
    color: '#0B223C',
    marginRight: 4,
  },

  card: {
    borderWidth: 1,
    borderColor: '#E8EDF3',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    padding: 14,
    marginBottom: 14,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  tagRow: {
    flexDirection: 'row',
    gap: 8,
  },

  orangeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF5E5',
    borderRadius: 50,
    paddingHorizontal: 8,
    paddingVertical: 3,
    gap: 4,
  },

  orangeTagText: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#E5A000',
  },

  priceTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF5E5',
    borderRadius: 50,
    paddingHorizontal: 8,
    paddingVertical: 3,
    gap: 4,
  },

  priceTagText: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#E5A000',
  },

  image: {
    width: 70,
    height: 60,
    borderRadius: 8,
  },

  cardTitle: {
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
    color: '#0B223C',
    marginTop: 8,
  },

  cardDesc: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    color: '#4A5568',
    marginTop: 4,
  },

  tagList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },

  featureTag: {
    backgroundColor: '#F1EFFF',
    borderRadius: 50,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 6,
    marginBottom: 6,
  },

  featureText: {
    fontSize: 11,
    fontFamily: 'Inter_500Medium',
    color: '#6B4EFF',
  },

  moreText: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    color: '#4B5563',
  },
  deleteButton: {
    marginTop: 8,
    backgroundColor: '#FFECEC',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },

  deleteText: {
    fontSize: 11,
    color: '#D11A2A',
    fontFamily: 'Inter_600SemiBold',
    marginLeft: 4,
  },
});
