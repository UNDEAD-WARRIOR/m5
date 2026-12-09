import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Alert, Pressable, RefreshControl, ScrollView, Text, TextInput, View } from "react-native";
import { useRouter } from "expo-router";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";
import type { Mission } from "../types/mission";

export default function MissionsScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [missions, setMissions] = useState<Mission[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState<Mission | null>(null);

  const loadMissions = useCallback(async (pull = false) => {
    if (!user) return;
    pull ? setRefreshing(true) : setLoading(true);
    setError("");
    const { data, error: queryError } = await supabase.from("missions").select("*").order("created_at", { ascending: false });
    if (queryError) setError(queryError.message);
    else setMissions((data ?? []) as Mission[]);
    setLoading(false);
    setRefreshing(false);
  }, [user]);

  useEffect(() => { loadMissions(); }, [loadMissions]);

  const addMission = async () => {
    const cleanTitle = title.trim();
    if (!cleanTitle || !user || saving) return;
    setSaving(true);
    setError("");
    const optimistic: Mission = {
      id: `temp-${Date.now()}`, title: cleanTitle, description: description.trim() || null,
      status: "pending", owner_id: user.id, created_at: new Date().toISOString(),
    };
    setMissions((current) => [optimistic, ...current]);
    setTitle(""); setDescription("");
    const { data, error: insertError } = await supabase.from("missions").insert({
      title: cleanTitle, description: optimistic.description, status: "pending", owner_id: user.id,
    }).select().single();
    if (insertError) {
      setMissions((current) => current.filter((item) => item.id !== optimistic.id));
      setError(insertError.message);
      setTitle(cleanTitle); setDescription(optimistic.description ?? "");
    } else {
      setMissions((current) => [data as Mission, ...current.filter((item) => item.id !== optimistic.id)]);
    }
    setSaving(false);
  };

  const changeStatus = async (mission: Mission) => {
    const nextStatus: Mission["status"] = mission.status === "pending" ? "in_progress" : mission.status === "in_progress" ? "completed" : "pending";
    setMissions((current) => current.map((item) => item.id === mission.id ? { ...item, status: nextStatus } : item));
    const { error: updateError } = await supabase.from("missions").update({ status: nextStatus }).eq("id", mission.id);
    if (updateError) { setError(updateError.message); await loadMissions(); }
  };

  const deleteMission = (mission: Mission) => {
  setConfirmDelete(mission);
};

const confirmDeleteMission = async () => {
  if (!confirmDelete) return;

  const mission = confirmDelete;
  setConfirmDelete(null);
  setError("");

  const { error: deleteError } = await supabase
    .from("missions")
    .delete()
    .eq("id", mission.id);

  if (deleteError) {
    setError(deleteError.message);
    return;
  }

  setMissions((current) =>
    current.filter((item) => item.id !== mission.id)
  );
};
  const statusLabel = (status: Mission["status"]) => status === "pending" ? "Menunggu" : status === "in_progress" ? "Berjalan" : "Selesai";
  return <ScrollView style={{ flex: 1, backgroundColor: "#020617" }} contentContainerStyle={{ paddingTop: 60, paddingBottom: 40 }} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => loadMissions(true)} tintColor="#22D3EE" />}>
    <View style={{ paddingHorizontal: 20 }}>
      <Pressable onPress={() => router.back()}><Text style={{ color: "#22D3EE", marginBottom: 18 }}>← Kembali</Text></Pressable>
      <Text style={{ color: "white", fontSize: 28, fontWeight: "900" }}>Organization Missions</Text>
      <Text style={{ color: "#94A3B8", marginTop: 6 }}>Data PostgreSQL cloud dengan isolasi per pengguna (RLS).</Text>
      <View style={{ backgroundColor: "#0F172A", padding: 16, borderRadius: 14, marginTop: 22 }}>
        <Text style={{ color: "white", fontSize: 17, fontWeight: "800" }}>Buat Misi Baru</Text>
        <TextInput value={title} onChangeText={setTitle} placeholder="Judul misi" placeholderTextColor="#64748B" style={{ color: "white", borderWidth: 1, borderColor: "#334155", borderRadius: 10, padding: 12, marginTop: 12 }} />
        <TextInput value={description} onChangeText={setDescription} placeholder="Deskripsi (opsional)" placeholderTextColor="#64748B" multiline style={{ color: "white", borderWidth: 1, borderColor: "#334155", borderRadius: 10, padding: 12, marginTop: 10, minHeight: 70, textAlignVertical: "top" }} />
        <Pressable disabled={saving || !title.trim()} onPress={addMission} style={{ backgroundColor: "#0891B2", opacity: saving || !title.trim() ? 0.5 : 1, padding: 14, borderRadius: 10, alignItems: "center", marginTop: 12 }}>
          {saving ? <ActivityIndicator color="white" /> : <Text style={{ color: "white", fontWeight: "800" }}>Tambah Misi</Text>}
        </Pressable>
      </View>
      {!!error && <Text style={{ color: "#FCA5A5", marginTop: 16 }}>Error: {error}</Text>}
      <View style={{ marginTop: 26, marginBottom: 12, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}><Text style={{ color: "white", fontSize: 19, fontWeight: "800" }}>Daftar Misi</Text><Pressable onPress={() => loadMissions(true)}><Text style={{ color: "#67E8F9" }}>Refresh</Text></Pressable></View>
    </View>
    {loading ? <ActivityIndicator color="#22D3EE" size="large" style={{ marginTop: 30 }} /> : missions.length === 0 ? <Text style={{ color: "#94A3B8", marginHorizontal: 20 }}>Belum ada misi untuk akun ini.</Text> : missions.map((mission) => <View key={mission.id} style={{ backgroundColor: "#0F172A", padding: 16, marginHorizontal: 20, marginBottom: 12, borderRadius: 14, borderWidth: 1, borderColor: "#1E293B" }}>
      <Text style={{ color: "white", fontSize: 16, fontWeight: "800" }}>{mission.title}</Text>
      {!!mission.description && <Text style={{ color: "#94A3B8", marginTop: 6 }}>{mission.description}</Text>}

{confirmDelete?.id === mission.id && (
  <View style={{ marginTop: 12, padding: 12, backgroundColor: "#451A1A", borderRadius: 10 }}>
    <Text style={{ color: "white", marginBottom: 10 }}>
      Yakin ingin menghapus misi "{mission.title}"?
    </Text>

    <View style={{ flexDirection: "row", gap: 10 }}>
      <Pressable
        onPress={() => setConfirmDelete(null)}
        style={{ flex: 1, padding: 10, backgroundColor: "#334155", borderRadius: 8, alignItems: "center" }}
      >
        <Text style={{ color: "white" }}>Batal</Text>
      </Pressable>

      <Pressable
        onPress={confirmDeleteMission}
        style={{ flex: 1, padding: 10, backgroundColor: "#DC2626", borderRadius: 8, alignItems: "center" }}
      >
        <Text style={{ color: "white" }}>Ya, Hapus</Text>
      </Pressable>
    </View>
  </View>
)}

      <Text style={{ color: "#67E8F9", marginTop: 10 }}>Status: {statusLabel(mission.status)}</Text>
      <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
        <Pressable onPress={() => changeStatus(mission)} style={{ backgroundColor: "#164E63", padding: 10, borderRadius: 8, flex: 1, alignItems: "center" }}><Text style={{ color: "white", fontWeight: "700" }}>Ubah Status</Text></Pressable>
        <Pressable onPress={() => deleteMission(mission)} style={{ backgroundColor: "#7F1D1D", padding: 10, borderRadius: 8, flex: 1, alignItems: "center" }}><Text style={{ color: "white", fontWeight: "700" }}>Hapus</Text></Pressable>
      </View>
    </View>)}
  </ScrollView>;
}
