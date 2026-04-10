import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/homeScreen';
import UploadScreen from '../screens/uploadScreen';
import SummaryScreen from '../screens/summaryScreen';
import EmergencyScreen from '../screens/emergencyScreen';
import ProfileScreen from '../screens/profileScreen';
import TimelineScreen from '../screens/timelineScreen';
import { COLORS } from '../constants/theme';

const Tab = createBottomTabNavigator();

function EmergencyTabButton({ children, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.emergencyBtn} activeOpacity={0.85}>
      <View style={styles.emergencyInner}>{children}</View>
    </TouchableOpacity>
  );
}

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: COLORS.accent,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarLabelStyle: { fontSize: 10, fontWeight: '600', marginBottom: 4 },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown: true,
          headerTitle: 'Health360',
          headerStyle: { backgroundColor: COLORS.primary },
          headerTitleStyle: {
            color: COLORS.accent,
            fontWeight: '800',
            fontSize: 22,
            letterSpacing: 0.5,
          },
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Upload"
        component={UploadScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cloud-upload" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Emergency"
        component={EmergencyScreen}
        options={{
          tabBarLabel: '🚨 SOS',
          tabBarIcon: ({ size }) => (
            <Ionicons name="warning" size={size + 4} color="#fff" />
          ),
          tabBarButton: (props) => <EmergencyTabButton {...props} />,
        }}
      />
      <Tab.Screen
        name="Timeline"
        component={TimelineScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="time" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.secondary,
    borderTopColor: COLORS.cardBorder,
    borderTopWidth: 1,
    height: 70,
    paddingBottom: 8,
    paddingTop: 6,
  },
  emergencyBtn: {
    top: -20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emergencyInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.emergency,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.emergency,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10,
  },
});