import { Tabs } from 'expo-router';

export default function AppLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="home"
        options={{
          headerTitle: 'Home',
          tabBarLabel: 'Home',
        }}
      />
    </Tabs>
  );
}
