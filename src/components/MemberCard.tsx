import { Image, Pressable, Text, View } from "react-native";
import type { Member } from "../types/member";

export default function MemberCard({
  member,
  isFavorite,
  onToggleFavorite,
}: {
  member: Member;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", backgroundColor: "#111827", marginHorizontal: 20, marginBottom: 10, padding: 12, borderRadius: 14 }}>
      <Image source={{ uri: member.image }} style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: "#334155" }} />
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={{ color: "white", fontWeight: "700" }}>{member.firstName} {member.lastName}</Text>
        <Text style={{ color: "#94A3B8", fontSize: 12 }} numberOfLines={1}>{member.email}</Text>
        <Text style={{ color: "#06B6D4", fontSize: 11 }}>{member.company?.title ?? "Organization Member"}</Text>
      </View>
      <Pressable onPress={onToggleFavorite} accessibilityLabel={isFavorite ? "Hapus favorit" : "Tambah favorit"} style={{ padding: 10 }}>
        <Text style={{ color: isFavorite ? "#FBBF24" : "#94A3B8", fontSize: 22 }}>{isFavorite ? "★" : "☆"}</Text>
      </Pressable>
    </View>
  );
}
