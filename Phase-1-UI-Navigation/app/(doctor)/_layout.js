
import { Stack } from "expo-router";
import { DoctorQueueProvider } from "../../context/DoctorQueueContext";
export default function DoctorLayout() {
  return (
    <DoctorQueueProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="dashboard" />
        <Stack.Screen name="queue" />
        <Stack.Screen name="patient-details" />
        <Stack.Screen name="services" />
      </Stack>
    </DoctorQueueProvider>
  );
}
