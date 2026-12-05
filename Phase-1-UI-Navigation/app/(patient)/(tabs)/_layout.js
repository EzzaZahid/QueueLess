import { Tabs } from "expo-router";
import { Text } from "react-native";

function TabIcon({ symbol, color }) {
  return (
    <Text
      style={{
        fontSize: 21,
        color,
        fontWeight: "700",
      }}
    >
      {symbol}
    </Text>
  );
}

export default function PatientTabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#087E8B",
        tabBarInactiveTintColor: "#91A0A5",

        tabBarStyle: {
          height: 68,
          paddingTop: 7,
          paddingBottom: 7,
          backgroundColor: "#FFFFFF",
          borderTopColor: "#E8EFF1",
          borderTopWidth: 1,
          elevation: 8,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <TabIcon symbol="⌂" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="my-queue"
        options={{
          title: "My Queue",
          tabBarIcon: ({ color }) => (
            <TabIcon symbol="◷" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="appointment-history"
        options={{
          title: "History",
          tabBarIcon: ({ color }) => (
            <TabIcon symbol="▤" color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <TabIcon symbol="●" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}