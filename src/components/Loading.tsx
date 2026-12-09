import { ActivityIndicator, Text, View } from "react-native";

export default function Loading({ message = "Memuat data..." }: { message?: string }) {
  return (
    <View style={{ padding: 20, alignItems: "center", gap: 8 }}>
      <ActivityIndicator size="large" color="#06B6D4" />
      <Text style={{ color: "#94A3B8" }}>{message}</Text>
    </View>
  );
}
