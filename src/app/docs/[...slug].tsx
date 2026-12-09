import { Pressable, ScrollView, Text } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function DynamicDocsScreen() {
  const router = useRouter();
  const { slug } = useLocalSearchParams<{ slug?: string | string[] }>();
  const path = Array.isArray(slug) ? slug.join("/") : slug ?? "unknown";
  const readablePath = path.replace(/-/g, " ");

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24, backgroundColor: "#F8FAFC" }}>
      <Text style={{ color: "#0891B2", fontSize: 13, marginBottom: 8 }}>DYNAMIC / CATCH-ALL ROUTE</Text>
      <Text style={{ fontSize: 26, fontWeight: "bold", color: "#0F172A", marginBottom: 12 }}>
        {readablePath}
      </Text>
      <Text style={{ color: "#475569", lineHeight: 22, marginBottom: 24 }}>
        Halaman ini membaca parameter slug dari URL. Nilai slug berbentuk array untuk path bertingkat, lalu digabungkan dengan tanda garis miring.
      </Text>
      <Text style={{ color: "#64748B", marginBottom: 20 }}>Path yang diterima: /{path}</Text>
      <Pressable onPress={() => router.back()} style={{ padding: 14, borderRadius: 10, backgroundColor: "#334155", marginBottom: 10 }}>
        <Text style={{ color: "white", textAlign: "center", fontWeight: "600" }}>Kembali</Text>
      </Pressable>
      <Pressable onPress={() => router.replace("/docs")} style={{ padding: 14, borderRadius: 10, backgroundColor: "#0891B2" }}>
        <Text style={{ color: "white", textAlign: "center", fontWeight: "600" }}>Dokumentasi</Text>
      </Pressable>
    </ScrollView>
  );
}
