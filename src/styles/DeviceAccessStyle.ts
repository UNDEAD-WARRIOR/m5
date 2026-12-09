import { StyleSheet } from "react-native";

export const deviceAccessStyles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#020617" },
  content: { padding: 20, paddingBottom: 36, gap: 16 },
  title: { color: "#F8FAFC", fontSize: 26, fontWeight: "800" },
  subtitle: { color: "#94A3B8", fontSize: 14, lineHeight: 21 },
  card: { backgroundColor: "#0F172A", borderColor: "#1E293B", borderWidth: 1, borderRadius: 16, padding: 16, gap: 10 },
  label: { color: "#94A3B8", fontSize: 12, fontWeight: "700", textTransform: "uppercase" },
  value: { color: "#E2E8F0", fontSize: 15 },
  button: { backgroundColor: "#0891B2", paddingVertical: 14, paddingHorizontal: 16, borderRadius: 12, alignItems: "center" },
  buttonText: { color: "#FFFFFF", fontWeight: "800", fontSize: 14 },
  secondaryButton: { backgroundColor: "#164E63", paddingVertical: 12, paddingHorizontal: 14, borderRadius: 12, alignItems: "center" },
  secondaryButtonText: { color: "#CFFAFE", fontWeight: "700" },
  error: { color: "#FCA5A5", fontSize: 13, lineHeight: 19 },
  muted: { color: "#64748B", fontSize: 13 },
  back: { color: "#67E8F9", fontWeight: "700", marginBottom: 4 },
});
