import { Tabs } from 'expo-router';
import { View, Text } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#171717', // neutral-900
          borderTopColor: '#262626', // neutral-800
        },
        tabBarActiveTintColor: '#6366f1', // indigo-500
        tabBarInactiveTintColor: '#737373', // neutral-500
      }}
    >
      <Tabs.Screen 
        name="index" 
        options={{ 
            title: 'Events',
            tabBarIcon: ({ color }) => <Text style={{color}}>🏠</Text> // Simple emoji for icon
        }} 
      />
      <Tabs.Screen 
        name="my-tickets" 
        options={{ 
            title: 'My Tickets',
            tabBarIcon: ({ color }) => <Text style={{color}}>🎟️</Text>
        }} 
      />
    </Tabs>
  );
}
