import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from '@expo-google-fonts/inter';
import { useRouter } from 'expo-router';
export default function NotificationsScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Quotations');

  // Load Inter Fonts
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });
  if (!fontsLoaded) {
    return <Text>Loading...</Text>;
  }

  // Dummy Notifications Data
  const notificationsData = [
    { id: '1', name: 'Ankush Kumar', type: 'Quotations' },
    { id: '2', name: 'Dinesh', type: 'Quotations' },
    { id: '3', name: 'Shivam', type: 'Quotations' },
    { id: '4', name: 'Anita Kumari', type: 'Quotations' },
  ];

  // 🔹 Alerts
  const handleProfile = () => Alert.alert('Profile', 'Profile settings coming soon');
  const handleNotification = () => Alert.alert('Notifications', 'No new notifications');

  // 🔹 Render Each Notification Card
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
      </View>
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={styles.notificationText}>
          <Text style={styles.boldText}>{item.name}</Text> has sent a quotation for you...
        </Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.viewButton}>
            <Text style={styles.viewButtonText}>View Quotation</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.deleteButton}>
            <Text style={styles.deleteButtonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  // 🔹 UI Render
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name='arrow-back' size={24} color='white' />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Notifications</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchBar}>
          <Ionicons name='search' size={18} color='#FFFFFF' />
          <TextInput
            placeholder='Search notifications...'
            placeholderTextColor='#FFFFFF'
            style={styles.searchInput}
          />
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {['All', 'Offers', 'Quotations'].map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.tabButton, activeTab === tab && styles.activeTabButton]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Notification List */}
      <FlatList
        data={notificationsData}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingHorizontal: 16 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingTop: 39,
    paddingBottom: 12,
  },
  headerRow: {
    flexDirection: 'col',
    alignItems: 'start',
    marginBottom: 12,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'Inter_600SemiBold',
    marginTop: 10,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    color: '#FFFFFF',
    backgroundColor: '#63B3FF',
    placeholderTextColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: '#FFFFFF',
    placeholderTextColor: '#FFFFFF',
    fontFamily: 'Inter_400Regular',
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: 12,
    marginBottom: 10,
    gap: 10,
  },
  tabButton: {
    borderWidth: 1,
    borderColor: '#0080FF',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  activeTabButton: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  tabText: {
    fontSize: 14,
    color: '#555',
    fontFamily: 'Inter_500Medium',
  },
  activeTabText: {
    color: '#fff',
    fontFamily: 'Inter_600SemiBold',
  },
  card: {
    width:345,
    height:95,
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 1,
  },
  avatar: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor:"#F8EDEB",
    borderRadius:50
  },
  avatarText: {
    fontSize: 30,
    fontFamily: 'Inter_600SemiBold',
    color: '#666666',
  },
  notificationText: {
    fontSize: 14,
    color: '#676767',
    fontFamily: 'Inter_400Regular',
  },
  boldText: {
    fontFamily: 'Inter_600SemiBold',
  },
  buttonRow: {
    width:182,
    height:26,
    flexDirection: 'row',
    marginTop: 8,
  },
  viewButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 10,
    backgroundColor:"#E0F0FF",
    borderRadius:10
  },
  deleteButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  viewButtonText: {
    color: '#0080FF',
   
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
  },
  deleteButtonText: {
    color: '#555',
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
  },
});
