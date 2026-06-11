import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Colors from '../config/colors';

import HomeScreen from '../screens/HomeScreen';
import HistoryScreen from '../screens/HistoryScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

// Simple SVG-free icon components for web compatibility
const HomeIcon = ({ color, size }) => (
  <View style={[styles.iconBase, { borderColor: color }]}>
    <View style={[styles.homeRoof, { borderBottomColor: color }]} />
    <View style={[styles.homeBody, { backgroundColor: color }]} />
  </View>
);

const HistoryIcon = ({ color, size }) => (
  <View style={[styles.iconBase]}>
    <View style={[styles.clockCircle, { borderColor: color }]}>
      <View style={[styles.clockHand, { backgroundColor: color }]} />
    </View>
  </View>
);

const SOSIcon = ({ focused }) => (
  <View style={styles.sosIconContainer}>
    <View style={[styles.sosCircle, { backgroundColor: focused ? Colors.primary : '#E57373' }]}>
      <Text style={styles.sosText}>SOS</Text>
    </View>
  </View>
);

const ProfileIcon = ({ color, size }) => (
  <View style={[styles.iconBase]}>
    <View style={[styles.personHead, { backgroundColor: color }]} />
    <View style={[styles.personBody, { backgroundColor: color }]} />
  </View>
);

const SOSPlaceholder = () => <View />;

const BottomTabNavigator = ({ navigation }) => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textMuted,
        tabBarLabelStyle: styles.tabLabel,
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{
          tabBarLabel: 'Beranda',
          tabBarIcon: ({ color, size }) => <HomeIcon color={color} size={size} />,
        }}
      />
      <Tab.Screen 
        name="History" 
        component={HistoryScreen} 
        options={{
          tabBarLabel: 'Riwayat',
          tabBarIcon: ({ color, size }) => <HistoryIcon color={color} size={size} />,
        }}
      />
      <Tab.Screen 
        name="SOSTab" 
        component={SOSPlaceholder}
        options={{
          tabBarLabel: '',
          tabBarIcon: ({ focused }) => <SOSIcon focused={focused} />,
        }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            navigation.navigate('Emergency', { contacts: [] });
          },
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen} 
        options={{
          tabBarLabel: 'Profil',
          tabBarIcon: ({ color, size }) => <ProfileIcon color={color} size={size} />,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
    height: 65,
    paddingBottom: 8,
    paddingTop: 8,
    elevation: 10,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  // Simple icon styles (no SVG dependency)
  iconBase: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  homeRoof: {
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  homeBody: {
    width: 14,
    height: 10,
    borderRadius: 2,
    marginTop: -1,
  },
  clockCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  clockHand: {
    width: 6,
    height: 2,
    borderRadius: 1,
    position: 'absolute',
    top: 8,
    left: 8,
  },
  personHead: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginBottom: 2,
  },
  personBody: {
    width: 16,
    height: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  // SOS center tab
  sosIconContainer: {
    marginTop: -20,
  },
  sosCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  sosText: {
    color: Colors.textWhite,
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1,
  },
});

export default BottomTabNavigator;
