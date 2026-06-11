import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import OnboardingScreen from '../screens/OnboardingScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import AdminDashboard from '../screens/AdminDashboard';
import EmergencyCountdown from '../screens/EmergencyCountdown';
import BottomTabNavigator from './BottomTabNavigator';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator 
      initialRouteName="Onboarding"
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: '#FFFFFF' },
      }}
    >
      {/* Auth Flow */}
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      
      {/* User Main Area with Bottom Tabs */}
      <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
      
      {/* Admin Area */}
      <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
      
      {/* Emergency Screen (overlays everything) */}
      <Stack.Screen 
        name="Emergency" 
        component={EmergencyCountdown}
        options={{
          presentation: 'fullScreenModal',
          gestureEnabled: false, // prevent swipe-to-dismiss during emergency
        }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
