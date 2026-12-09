import { useCallback, useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import Loading from "../components/Loading";
import MemberCard from "../components/MemberCard";
import ErrorMessage from "../components/ErrorMessage";
import type { Member } from "../types/member";
import { getMemberById } from "../services/memberService";
import { getFavoriteIds, toggleFavorite } from "../services/favoriteService";

export default function FavoriteScreen() {
  const router = useRouter();
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadFavorites = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const ids = await getFavoriteIds();
      const favoriteMembers = await Promise.all(ids.map((id) => getMemberById(id)));
      setMembers(favoriteMembers);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat daftar favorit.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadFavorites(); }, [loadFavorites]);

  const removeFavorite = async (id: number) => {
    await toggleFavorite(id);
    setMembers((current) => current.filter((member) => member.id !== id));
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#020617" }} contentContainerStyle={{ paddingTop: 60, paddingBottom: 30 }}>
      <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
        <Pressable onPress={() => router.back()}><Text style={{ color: "#06B6D4", marginBottom: 18 }}>← Kembali</Text></Pressable>
        <Text style={{ color: "white", fontSize: 28, fontWeight: "800" }}>Favorite Members</Text>
        <Text style={{ color: "#94A3B8", marginTop: 6 }}>Tersimpan secara lokal menggunakan AsyncStorage.</Text>
      </View>
      {loading ? <Loading message="Memuat favorit..." /> : error ? <ErrorMessage message={error} onRetry={loadFavorites} /> : members.length === 0 ? <Text style={{ color: "#94A3B8", marginHorizontal: 20 }}>Belum ada anggota favorit. Tambahkan melalui halaman Members.</Text> : members.map((member) => (
        <MemberCard key={member.id} member={member} isFavorite onToggleFavorite={() => removeFavorite(member.id)} />
      ))}
    </ScrollView>
  );
}
