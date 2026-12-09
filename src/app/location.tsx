import { useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import * as Location from "expo-location";
import type { LocationObject } from "expo-location";
import { deviceAccessStyles as s } from "../styles/DeviceAccessStyle";

export default function LocationScreen() {
  const router = useRouter();
  const [location, setLocation] = useState<LocationObject | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getLocation = async () => {
    setLoading(true);
    setError("");
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (permission.status !== "granted") {
        setError("Izin lokasi ditolak. Aktifkan izin lokasi melalui pengaturan perangkat untuk mencoba kembali.");
        return;
      }
      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      setLocation(currentLocation);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Lokasi gagal diambil.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={s.page} contentContainerStyle={s.content}>
      <Pressable onPress={() => router.back()}><Text style={s.back}>‹ Kembali</Text></Pressable>
      <Text style={s.title}>Location / GPS</Text>
      <Text style={s.subtitle}>Aplikasi meminta izin lokasi, mengambil posisi perangkat, lalu menyimpan hasilnya ke state.</Text>
      <Pressable style={s.button} onPress={getLocation} disabled={loading}>
        {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={s.buttonText}>Ambil Lokasi</Text>}
      </Pressable>
      {error ? <Text style={s.error}>{error}</Text> : null}
      {location ? (
        <View style={s.card}>
          <Text style={s.label}>Hasil lokasi</Text>
          <Text style={s.value}>Latitude: {location.coords.latitude}</Text>
          <Text style={s.value}>Longitude: {location.coords.longitude}</Text>
          <Text style={s.value}>Accuracy: {location.coords.accuracy ?? "Tidak tersedia"} meter</Text>
          <Text style={s.muted}>Waktu pengambilan: {new Date(location.timestamp).toLocaleString()}</Text>
        </View>
      ) : (
        <View style={s.card}><Text style={s.muted}>Informasi lokasi belum ditampilkan. Tekan tombol Ambil Lokasi untuk memulai.</Text></View>
      )}
    </ScrollView>
  );
}
