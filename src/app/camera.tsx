import { useState } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { CameraView, useCameraPermissions } from "expo-camera";
import { deviceAccessStyles as s } from "../styles/DeviceAccessStyle";

export default function CameraScreen() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<"front" | "back">("back");

  if (!permission) {
    return <View style={[s.page, { alignItems: "center", justifyContent: "center" }]}><ActivityIndicator color="#22D3EE" /></View>;
  }

  if (!permission.granted) {
    return (
      <View style={[s.page, { padding: 20, justifyContent: "center", gap: 16 }]}>
        <Pressable onPress={() => router.back()}><Text style={s.back}>‹ Kembali</Text></Pressable>
        <Text style={s.title}>Camera Access</Text>
        <Text style={s.subtitle}>Aplikasi membutuhkan izin kamera untuk menampilkan preview.</Text>
        <Pressable style={s.button} onPress={requestPermission}><Text style={s.buttonText}>Berikan Izin Kamera</Text></Pressable>
      </View>
    );
  }

  return (
    <View style={s.page}>
      <View style={{ padding: 18, gap: 8 }}>
        <Pressable onPress={() => router.back()}><Text style={s.back}>‹ Kembali</Text></Pressable>
        <Text style={s.title}>Camera Access</Text>
        <Text style={s.subtitle}>Preview kamera aktif. Gunakan tombol di bawah untuk mengganti kamera.</Text>
      </View>
      <View style={{ flex: 1, overflow: "hidden", marginHorizontal: 16, borderRadius: 18 }}>
        <CameraView style={{ flex: 1 }} facing={facing} />
      </View>
      <View style={{ padding: 16 }}>
        <Pressable style={s.button} onPress={() => setFacing((current) => current === "back" ? "front" : "back")}>
          <Text style={s.buttonText}>Ganti ke Kamera {facing === "back" ? "Depan" : "Belakang"}</Text>
        </Pressable>
      </View>
    </View>
  );
}
