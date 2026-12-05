import { Stack } from "expo-router";

export default function PatientLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="doctor/[id]" />
      <Stack.Screen name="select-service" />
      <Stack.Screen name="queue-review" />
      <Stack.Screen name="queue-ticket" />
    </Stack>
  );
}