import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { AuthProvider, useAuth } from "../context/AuthContext";

function RootNavigator() {
  const { user, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (!user && !inAuthGroup) {
      router.replace("/(auth)/login");
    } else if (user && inAuthGroup) {
      router.replace("/");
    }
  }, [user, isLoading, segments, router]);

  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#020617",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ActivityIndicator size="large" color="#22D3EE" />
      </View>
    );
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="(auth)/login" />
      <Stack.Screen name="index" />
      <Stack.Screen name="events" />
      <Stack.Screen name="members" />
      <Stack.Screen name="favorite" />
      <Stack.Screen name="missions" />
      <Stack.Screen name="secure-vault" />

      {/* Device Access */}
      <Stack.Screen name="device-access" />
      <Stack.Screen name="camera" />
      <Stack.Screen name="haptics" />
      <Stack.Screen name="device-info" />

      <Stack.Screen name="docs/index" />
      <Stack.Screen name="docs/[...slug]" />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}
