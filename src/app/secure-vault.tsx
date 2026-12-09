import { ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import SecureVaultDemo from "../components/asset/SecureVaultDemo";
import { Pressable } from "react-native";
export default function SecureVaultScreen() {
  const router = useRouter();
  return <ScrollView style={{ flex: 1, backgroundColor: "#020617" }} contentContainerStyle={{ paddingTop: 60, paddingBottom: 30 }}>
    <View style={{ paddingHorizontal: 20 }}><Pressable onPress={() => router.back()}><Text style={{ color: "#22D3EE", marginBottom: 18 }}>← Kembali</Text></Pressable><Text style={{ color: "white", fontSize: 27, fontWeight: "900" }}>Codelab 1: Brankas Terenkripsi</Text><Text style={{ color: "#94A3B8", marginTop: 8 }}>Demo menyimpan, membaca, dan menghapus token percobaan menggunakan expo-secure-store.</Text></View>
    <SecureVaultDemo />
  </ScrollView>;
}
