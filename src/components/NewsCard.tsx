import { Text, View } from "react-native";
import type { NewsItem } from "../types/news";

export default function NewsCard({ item }: { item: NewsItem }) {
  return (
    <View style={{ backgroundColor: "#1E293B", marginHorizontal: 20, marginBottom: 10, padding: 16, borderRadius: 14 }}>
      <Text style={{ color: "white", fontWeight: "700", marginBottom: 6 }}>{item.title}</Text>
      <Text style={{ color: "#CBD5E1", lineHeight: 20 }} numberOfLines={3}>{item.body}</Text>
      <Text style={{ color: "#06B6D4", fontSize: 11, marginTop: 8 }}>Post #{item.id} · {item.views ?? 0} views</Text>
    </View>
  );
}
