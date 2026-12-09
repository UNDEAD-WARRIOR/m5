import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { deviceAccessStyles as s } from "../styles/DeviceAccessStyle";

const items = [
  {
    route: "/camera",
    icon: "camera-outline" as const,
    title: "Camera Access",
    desc: "Tampilkan preview kamera dan ganti kamera depan/belakang.",
  },
  {
    route: "/haptics",
    icon: "phone-portrait-outline" as const,
    title: "Haptic Feedback",
    desc: "Uji berbagai jenis getaran pada perangkat.",
  },
];

export default function DeviceAccessScreen() {
  const router = useRouter();

  return (
    <ScrollView style={s.page} contentContainerStyle={s.content}>
      <Pressable onPress={() => router.back()}>
        <Text style={s.back}>‹ Kembali</Text>
      </Pressable>

      <Text style={s.title}>Device Access</Text>

      <Text style={s.subtitle}>
        Fitur akses perangkat untuk mendukung proses onboarding organisasi.
      </Text>

      {items.map((item) => (
        <Pressable
          key={item.route}
          style={s.card}
          onPress={() => router.push(item.route as never)}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 12,
            }}
          >
            <Ionicons name={item.icon} size={28} color="#22D3EE" />

            <View style={{ flex: 1, gap: 4 }}>
              <Text
                style={{
                  color: "#F8FAFC",
                  fontWeight: "800",
                  fontSize: 17,
                }}
              >
                {item.title}
              </Text>

              <Text style={s.subtitle}>{item.desc}</Text>
            </View>

            <Ionicons name="chevron-forward" size={20} color="#64748B" />
          </View>
        </Pressable>
      ))}

      <Text style={s.muted}>
        Device Information akan ditambahkan sebagai live modification saat
        praktikum.
      </Text>
    </ScrollView>
  );
}
