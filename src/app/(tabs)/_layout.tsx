import { Tabs } from 'expo-router';
import { Text } from 'react-native';
export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#000' }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Thuis',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>⌂</Text>,
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: 'Kaart',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>🗺</Text>,
        }}
      />
      <Tabs.Screen
        name="friends"
        options={{
          title: 'Jij & Vrienden',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>👤</Text>,
        }}
      />
      <Tabs.Screen
        name="suggestions"
        options={{
          title: 'Suggesties',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>?</Text>,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Instellingen',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>⛭</Text>,
        }}
      />
    </Tabs>
  );
}
