import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: "slide_from_right" }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="events" />
      <Stack.Screen name="members" />
      <Stack.Screen name="favorite" />
      <Stack.Screen name="docs/index" />
      <Stack.Screen name="docs/[...slug]" />
    </Stack>
  );
}
