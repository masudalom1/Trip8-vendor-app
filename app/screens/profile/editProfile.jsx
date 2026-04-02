import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';

import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from '@expo-google-fonts/inter';

import { useAuthStore } from '../../../store/authStore';

export default function EditProfileScreen() {
  const router = useRouter();
  const { token } = useAuthStore();

  // ✅ ALL HOOKS FIRST
  const [focusedField, setFocusedField] = useState(null);
  const [profileImage, setProfileImage] = useState(null);

  const [name, setName] = useState('TRIP8');
  const [email, setEmail] = useState('hello@trip8.ai');
  const [phone, setPhone] = useState('+91 78965 69006');
  const [gender, setGender] = useState('male');
  const [city, setCity] = useState('Guwahati');

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  const getBorderColor = fieldName => (focusedField === fieldName ? '#0080FF' : '#ccc');

  const handleImagePick = async () => {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        alert('Permission required');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.2,
        allowsEditing: true,
      });

      if (!result.canceled && result.assets?.length > 0) {
        const localUri = result.assets[0].uri;

        setProfileImage(localUri); // ✅ Instant UI Update

        uploadProfileImage(localUri); // ✅ Upload to backend
      }
    } catch (error) {
      console.log('Image Pick Error:', error);
    }
  };

  // ✅ SAFE FUNCTION (NO HOISTING BUG)
  const fetchProfile = async () => {
    try {
      const response = await fetch('https://trip-8-backend.vercel.app/api/profile/me', {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const text = await response.text();
      console.log('RAW RESPONSE:', text);

      let data;
      try {
        data = JSON.parse(text);
      } catch (e) {
        console.log('INVALID JSON RESPONSE');
        return;
      }

      console.log('PROFILE DATA:', data);

      if (response.ok && data.success) {
        const user = data.user;

        setName(user.name);
        setEmail(user.email);
        setPhone(user.phone);
        setGender(user.gender);
        setCity(user.city);
        setProfileImage(user.profileImage);
      }
    } catch (error) {
      console.log('Profile Fetch Error:', error);
    }
  };

  // ✅ useEffect MUST BE BEFORE RETURN 🔥🔥🔥
  useEffect(() => {
    if (token) {
      fetchProfile();
    }
  }, [token]);

  // ✅ RETURN AFTER ALL HOOKS 🔥🔥🔥
  if (!fontsLoaded) return null;

  const handleSave = async () => {
    if (!name || !email || !phone || !gender || !city) {
      alert('Please fill in all fields.');
      return;
    }

    try {
      const response = await fetch('https://trip-8-backend.vercel.app/api/profile/editProfile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          gender,
          city,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        alert('Profile updated successfully ✅');
        router.back();
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert('Network Error');
    }
  };

  const uploadProfileImage = async imageUri => {
    try {
      if (!token) return;

      const formData = new FormData();

      formData.append('file', {
        uri: imageUri,
        name: 'profile.jpg',
        type: 'image/jpeg',
      });

      const response = await fetch('https://trip-8-backend.vercel.app/api/profile/profile-image', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
      const text = await response.text();
      console.log('IMAGE UPLOAD RESPONSE:', text);

      if (!text || !text.startsWith('{')) {
        console.log('Invalid JSON Response');
        return;
      }

      const data = JSON.parse(text);

      if (response.ok && data.success) {
        setProfileImage(data.imageUrl); // ✅ Cloudinary URL
      }
    } catch (error) {
      console.log('Upload Error:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <View style={styles.backRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.iconPlaceholder}>
            <Ionicons name='arrow-back' size={22} color='#15202B' />
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>Edit Profile</Text>

        <View style={styles.imageContainer}>
          <Image
            source={{
              uri: profileImage || 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
            }}
            style={styles.profileImage}
          />
          <TouchableOpacity style={styles.cameraIcon} onPress={handleImagePick}>
            <Ionicons name='camera' size={18} color='#fff' />
          </TouchableOpacity>
        </View>

        <View style={styles.form}>
          <View style={[styles.inputBox, { borderColor: getBorderColor('name') }]}>
            <Text style={styles.floatingLabel}>Name</Text>
            <TextInput
              style={styles.input}
              value={name}
              placeholder='Enter your name'
              placeholderTextColor='#999'
              onChangeText={setName}
              onFocus={() => setFocusedField('name')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          <View style={[styles.inputBox, { borderColor: getBorderColor('email') }]}>
            <Text style={styles.floatingLabel}>Email</Text>
            <TextInput
              style={styles.input}
              value={email}
              placeholder='Enter your email'
              placeholderTextColor='#999'
              onChangeText={setEmail}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          <View style={[styles.inputBox, { borderColor: getBorderColor('phone') }]}>
            <Text style={styles.floatingLabel}>Phone Number</Text>
            <TextInput
              style={styles.input}
              value={phone}
              placeholder='Enter phone number'
              placeholderTextColor='#999'
              onChangeText={setPhone}
              keyboardType='phone-pad'
              onFocus={() => setFocusedField('phone')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          <View style={[styles.inputBox, { borderColor: getBorderColor('gender') }]}>
            <Text style={styles.floatingLabel}>Gender</Text>
            <TextInput
              style={styles.input}
              value={gender}
              placeholder='Enter gender'
              placeholderTextColor='#999'
              onChangeText={setGender}
              onFocus={() => setFocusedField('gender')}
              onBlur={() => setFocusedField(null)}
            />
          </View>

          <View style={[styles.inputBox, { borderColor: getBorderColor('city') }]}>
            <Text style={styles.floatingLabel}>City</Text>
            <TextInput
              style={styles.input}
              value={city}
              placeholder='Enter city'
              placeholderTextColor='#999'
              onChangeText={setCity}
              onFocus={() => setFocusedField('city')}
              onBlur={() => setFocusedField(null)}
            />
          </View>
        </View>

        <TouchableOpacity style={styles.saveButton} activeOpacity={0.8} onPress={handleSave}>
          <Text style={styles.saveText}>Save Details</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
  },
  backRow: {
    flexDirection: 'row',
    marginTop: 26,
  },
  iconPlaceholder: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',

    paddingRight: 14,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 20,
    color: '#000',
    marginTop: 10,
    marginBottom: 25,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 25,
  },
  profileImage: {
    width: 122,
    height: 122,
    borderRadius: 50,
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 5,
    right: 135,
    backgroundColor: '#0080FF',
    padding: 6,
    borderRadius: 20,
  },
  form: {
    marginBottom: 20,
  },
  inputBox: {
    borderWidth: 1.2,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingTop: 16,
    paddingBottom: 10,
    marginBottom: 16,
    position: 'relative',
  },
  floatingLabel: {
    position: 'absolute',
    top: -10,
    left: 14,
    backgroundColor: '#fff',
    paddingHorizontal: 6,
    fontSize: 12,
    color: '#676767',
    fontFamily: 'Inter_500Medium',
  },
  input: {
    fontSize: 15,
    color: '#000',
    fontFamily: 'Inter_500Medium',
  },
  saveButton: {
    backgroundColor: '#0080FF',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  saveText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    color: '#fff',
  },
});
