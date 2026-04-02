import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Feather, MaterialIcons, SimpleLineIcons } from '@expo/vector-icons';

const TabBarIcon = ({ name, color, focused }) => {
  const getIcon = () => {
    switch (name) {
      case 'home':
        return (
          <View style={[styles.iconContainer, focused && styles.activeIconContainer]}>
            <Feather name='home' size={20} color={focused ? '#FFFFFF' : color} />
          </View>
        );
      case 'assets':
        return (
          <View style={styles.iconContainer}>
            <SimpleLineIcons name='layers' size={20} color={color} />
          </View>
        );
      case 'quotes':
        return (
          <View style={styles.iconContainer}>
            <MaterialIcons name='star-outline' size={22} color={color} />
          </View>
        );
      case 'bookings':
        return (
          <View style={styles.iconContainer}>
            <Feather name='calendar' size={20} color={color} />
          </View>
        );
      default:
        return null;
    }
  };

  return getIcon();
};

const styles = StyleSheet.create({
  iconContainer: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeIconContainer: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default TabBarIcon;
