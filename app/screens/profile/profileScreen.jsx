import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import {
  Ionicons,
  Feather,
  MaterialIcons,
  MaterialCommunityIcons,
  FontAwesome5,
} from '@expo/vector-icons';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from '@expo-google-fonts/inter';
import { useRouter } from 'expo-router';

const ProfileScreen = () => {
  const router = useRouter();
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  if (!fontsLoaded) return <Text>Loading...</Text>;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.profileHeader}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name='arrow-back' size={22} color='#fff' />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
       </View>
        <TouchableOpacity style={styles.editIcon} onPress={()=>router.push("./editProfile")}>
          <Feather name='edit' size={18} color='#263238' />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} >
        {/* Profile Info */}
        <View style={styles.content}>
          <View style={styles.profileContainer}>
            <View style={styles.imageWrapper}>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e' }}
                style={styles.profileImage}
              />
              <TouchableOpacity style={styles.cameraIcon}>
                <Feather name='camera' size={16} color='#000' />
              </TouchableOpacity>
            </View>

            <Text style={styles.name}>Priyanka Sharma</Text>

            <View style={styles.badge}>
              <Text style={styles.badgeText}>Premium User</Text>
            </View>
          </View>
        </View>

        {/* Menu Section */}
        <View style={styles.menuContainer}>
          <MenuItem
            icon={<Ionicons name='key-outline' size={20} color='#000' />}
            title='Change Password'
            onPress={() => router.push('./changePassword')}
          />
          <MenuItem
            icon={<MaterialCommunityIcons name='file-document-outline' size={20} color='#000' />}
            title='My Booking'
            onPress={() => router.push('../../(tabs)/bookings')}
          />
          <MenuItem
            icon={<Feather name='file-text' size={20} color='#000' />}
            title='My Quotations'
            onPress={() => router.push('/screens/my-quotations')}
          />
          <MenuItem
            icon={<MaterialCommunityIcons name='map-marker-path' size={20} color='#000' />}
            title='My Itineraries'
            onPress={() => router.push('/screens/my-itineraries')}
          />
          <MenuItem
            icon={<Ionicons name='notifications-outline' size={20} color='#000' />}
            title='Notifications'
            onPress={() => router.push('../notification/notificationsScreen')}
          />
          <MenuItem
            icon={<Feather name='headphones' size={20} color='#000' />}
            title='Help & Support'
            onPress={() => router.push('./helpScreen')}
          />
          <MenuItem
            icon={<Feather name='message-square' size={20} color='#000' />}
            title='Feedback'
            onPress={() => router.push('/screens/feedback')}
          />

          <TouchableOpacity
            style={[styles.menuItem, { marginTop: 10, justifyContent: 'flex-start', gap: 15 }]}
            onPress={() => router.push('/screens/logout')}
          >
            <Feather name='log-out' size={20} color='#FF3B30' />
            <Text style={[styles.menuText, { color: '#FF3B30' }]}>Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Reusable Menu Item Component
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
  profileHeader:{
    flex:1,
    flexDirection:"col"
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
  
  content: {
    alignItems: 'center',
    marginTop: 30,
    border:1,
    borderTopLeftRadius:24
    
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
  cameraIcon: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 4,
    elevation: 4,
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
});

export default ProfileScreen;
