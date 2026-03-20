import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#111827" },
          headerTintColor: "#fff",
          contentStyle: { backgroundColor: "#111827" },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="camera" options={{ title: "Snap Meal", presentation: "modal" }} />
        <Stack.Screen name="assistant" options={{ title: "AI Assistant" }} />
      </Stack>
    </>
  );
}
