import { Pressable, Text, View } from "react-native";

export default function ErrorMessage({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <View style={{ backgroundColor: "#3F1D2E", padding: 16, borderRadius: 12, marginHorizontal: 20, marginBottom: 12 }}>
      <Text style={{ color: "#FCA5A5", marginBottom: 10 }}>{message}</Text>
      <Pressable onPress={onRetry} style={{ alignSelf: "flex-start", backgroundColor: "#7F1D1D", paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 }}>
        <Text style={{ color: "white", fontWeight: "600" }}>Coba Lagi</Text>
      </Pressable>
    </View>
  );
}
