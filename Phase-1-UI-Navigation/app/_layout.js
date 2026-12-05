
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { QueueProvider } from "../context/QueueContext";

export default function RootLayout() {
  return (
    <QueueProvider>
      <StatusBar style="dark" />

      <Stack
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
        }}
      />
    </QueueProvider>
  );
}
