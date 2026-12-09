import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";

const events = [
  "Open Recruitment 2026",
  "Organization Introduction",
  "Leadership Training",
];

export default function EventsScreen() {
  const router = useRouter();
  const [selectedEvent, setSelectedEvent] = useState("");
  const [message, setMessage] = useState("Pilih event untuk melihat detailnya.");

  useEffect(() => {
    if (selectedEvent) setMessage(`Event dipilih: ${selectedEvent}`);
  }, [selectedEvent]);

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24, backgroundColor: "#F8FAFC" }}>
      <Text style={{ fontSize: 28, fontWeight: "bold", color: "#0F172A", marginBottom: 8 }}>
        Upcoming Events
      </Text>
      <Text style={{ color: "#475569", marginBottom: 20 }}>{message}</Text>

      {events.map((event) => (
        <Pressable
          key={event}
          onPress={() => {
            setSelectedEvent(event);
            router.push({ pathname: "/docs/[...slug]", params: { slug: ["events", event.toLowerCase().replace(/\s+/g, "-")] } });
          }}
          style={{ backgroundColor: "white", borderRadius: 12, padding: 18, marginBottom: 12, borderWidth: 1, borderColor: "#E2E8F0" }}
        >
          <Text style={{ color: "#0F172A", fontWeight: "600", fontSize: 16 }}>{event}</Text>
          <Text style={{ color: "#0891B2", marginTop: 6 }}>Lihat detail →</Text>
        </Pressable>
      ))}

      <View style={{ flexDirection: "row", gap: 12, marginTop: 12 }}>
        <Pressable onPress={() => router.back()} style={{ flex: 1, padding: 14, borderRadius: 10, backgroundColor: "#334155" }}>
          <Text style={{ textAlign: "center", color: "white", fontWeight: "600" }}>Kembali</Text>
        </Pressable>
        <Pressable onPress={() => router.replace("/")} style={{ flex: 1, padding: 14, borderRadius: 10, backgroundColor: "#0891B2" }}>
          <Text style={{ textAlign: "center", color: "white", fontWeight: "600" }}>Ke Home</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
