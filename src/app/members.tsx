import { useCallback, useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import MemberCard from "../components/MemberCard";
import type { Member } from "../types/member";
import { getMembers } from "../services/memberService";
import { getFavoriteIds, toggleFavorite } from "../services/favoriteService";

export default function MembersScreen() {
  const router = useRouter();
  const [members, setMembers] = useState<Member[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadMembers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [data, favorites] = await Promise.all([getMembers(), getFavoriteIds()]);
      setMembers(data);
      setFavoriteIds(favorites);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mengambil data anggota.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadMembers(); }, [loadMembers]);

  const onFavorite = async (id: number) => {
    try { setFavoriteIds(await toggleFavorite(id)); }
    catch { setError("Gagal menyimpan favorit. Coba lagi."); }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#020617" }} contentContainerStyle={{ paddingTop: 60, paddingBottom: 30 }}>
      <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
        <Pressable onPress={() => router.back()}><Text style={{ color: "#06B6D4", marginBottom: 18 }}>← Kembali</Text></Pressable>
        <Text style={{ color: "white", fontSize: 28, fontWeight: "800" }}>Organization Members</Text>
        <Text style={{ color: "#94A3B8", marginTop: 6 }}>Data langsung dari https://dummyjson.com/users</Text>
      </View>
      {loading ? <Loading message="Memuat anggota..." /> : error ? <ErrorMessage message={error} onRetry={loadMembers} /> : members.map((member) => (
        <MemberCard key={member.id} member={member} isFavorite={favoriteIds.includes(member.id)} onToggleFavorite={() => onFavorite(member.id)} />
      ))}
      <Pressable onPress={loadMembers} style={{ margin: 20, padding: 14, backgroundColor: "#164E63", borderRadius: 12 }}><Text style={{ color: "white", textAlign: "center", fontWeight: "700" }}>Muat Ulang</Text></Pressable>
    </ScrollView>
  );
}
