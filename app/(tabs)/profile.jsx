import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from '@expo-google-fonts/inter';

import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Alert } from 'react-native';

import { useAuthStore } from '../../store/authStore';
import { useEffect } from 'react';

const ProfileScreen = () => {
  const router = useRouter();

  const { user, token, logout, setUser } = useAuthStore();

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  // ✅ DEFINE FUNCTION FIRST (CRITICAL FIX 🔥)
  const fetchProfile = async () => {
    try {
      const response = await fetch('https://trip-8-backend.vercel.app/api/profile/me', {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const text = await response.text();

      console.log('RAW PROFILE RESPONSE:', text);

      const data = JSON.parse(text);

      if (response.ok && data.success) {
        setUser(data.user);
      }
    } catch (error) {
      console.log('Profile Fetch Error:', error);
    }
  };

  // ✅ SAFE useEffect
  useEffect(() => {
    if (token) {
      fetchProfile();
    }
  }, [token]);

  if (!fontsLoaded) return <Text>Loading...</Text>;

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace('/auth/login');
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.profileHeader}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name='arrow-back' size={22} color='#fff' />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Profile</Text>
        </View>

        <TouchableOpacity
          style={styles.editIcon}
          onPress={() => router.push('../screens/profile/editProfile')}
        >
          <Feather name='edit' size={18} color='#263238' />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.profileContainer}>
            <Image
              source={{
                uri:
                  user?.profileImage ||
                  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyFH-5_P3FEF5xKoBSFRyN-HuKAZZhkgfGug&s',
              }}
              style={styles.profileImage}
            />

            <Text style={styles.name}>{user?.name || 'User'}</Text>
          </View>
        </View>

        <View style={styles.menuContainer}>
          <MenuItem
            icon={<Ionicons name='key-outline' size={20} color='#000' />}
            title='Change Password'
            onPress={() => router.push('../auth/forgot-password')}
          />
          <MenuItem
            icon={<MaterialCommunityIcons name='calendar-check-outline' size={20} color='#000' />}
            title='Availability'
            onPress={() => router.push('../screens/assets/availability')}
          />

          <MenuItem
            icon={<MaterialCommunityIcons name='file-document-outline' size={20} color='#000' />}
            title='My Booking'
            onPress={() => router.push('./')}
          />

          <MenuItem
            icon={<Ionicons name='notifications-outline' size={20} color='#000' />}
            title='Notifications'
            onPress={() => router.push('../screens/notification/notificationsScreen')}
          />

          <MenuItem
            icon={<Feather name='headphones' size={20} color='#000' />}
            title='Help & Support'
            onPress={() => router.push('../screens/support/support')}
          />

          <MenuItem
            icon={<Feather name='message-square' size={20} color='#000' />}
            title='Feedback'
            onPress={() => router.push('../screens/feedback/feedback')}
          />

          <TouchableOpacity style={[styles.menuItem, styles.logoutItem]} onPress={handleLogout}>
            <View style={styles.menuLeft}>
              <Feather name='log-out' size={20} color='#FF3B30' />
              <Text style={[styles.menuText, { color: '#FF3B30' }]}>Logout</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const MenuItem = ({ icon, title, onPress }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <View style={styles.menuLeft}>
      {icon}
      <Text style={styles.menuText}>{title}</Text>
    </View>

    <Ionicons name='chevron-forward' size={18} color='#999' />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  header: {
    height: 160,
    backgroundColor: '#0080FF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 18,
  },

  // ❌ flexDirection: 'col' → INVALID
  profileHeader: {
    flexDirection: 'column',
    justifyContent: 'center',
  },

  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    marginTop: 10,
  },

  editIcon: {
    backgroundColor: '#fff',
    borderRadius: 50,
    padding: 8,
  },

  // ❌ border: 1 → INVALID in RN
  content: {
    alignItems: 'center',
    marginTop: 30,
  },

  profileContainer: {
    alignItems: 'center',
  },

  imageWrapper: {
    position: 'relative',
  },

  profileImage: {
    width: 122,
    height: 122,
    borderRadius: 60,
  },

  name: {
    fontSize: 20,
    color: '#333',
    fontFamily: 'Inter_700Bold',
    marginTop: 14,
  },

  badge: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 8,
  },

  badgeText: {
    color: '#fff',
    fontFamily: 'Inter_700Bold',
    fontSize: 13,
  },

  menuContainer: {
    marginTop: 30,
    paddingHorizontal: 25,
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  },

  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },

  menuText: {
    fontSize: 16,
    color: '#222',
    fontFamily: 'Inter_600SemiBold',
  },

  logoutItem: {
    marginTop: 10,
  },
});

export default ProfileScreen;
