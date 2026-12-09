import { Pressable, ScrollView, Text } from "react-native";
import { useRouter } from "expo-router";

const sections = ["getting-started", "events", "registration"];

export default function DocsIndexScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24, backgroundColor: "#F8FAFC" }}>
      <Text style={{ fontSize: 26, fontWeight: "bold", color: "#0F172A", marginBottom: 8 }}>
        Smart QR Documentation
      </Text>
      <Text style={{ color: "#475569", marginBottom: 20 }}>
        Pilih topik dokumentasi untuk melihat route dinamis.
      </Text>
      {sections.map((section) => (
        <Pressable
          key={section}
          onPress={() => router.push({ pathname: "/docs/[...slug]", params: { slug: [section] } })}
          style={{ padding: 16, borderRadius: 10, backgroundColor: "white", borderWidth: 1, borderColor: "#E2E8F0", marginBottom: 10 }}
        >
          <Text style={{ color: "#0F172A", fontSize: 16 }}>{section}</Text>
        </Pressable>
      ))}
      <Pressable onPress={() => router.back()} style={{ padding: 14, marginTop: 8, backgroundColor: "#334155", borderRadius: 10 }}>
        <Text style={{ color: "white", textAlign: "center" }}>Kembali</Text>
      </Pressable>
    </ScrollView>
  );
}
