import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import * as DocumentPicker from "expo-document-picker";
import type { DocumentPickerAsset } from "expo-document-picker";
import { deviceAccessStyles as s } from "../styles/DeviceAccessStyle";

export default function DocumentScreen() {
  const router = useRouter();
  const [document, setDocument] = useState<DocumentPickerAsset | null>(null);
  const [error, setError] = useState("");

  const pickDocument = async () => {
    setError("");
    try {
      const result = await DocumentPicker.getDocumentAsync({
        copyToCacheDirectory: true,
        multiple: false,
      });
      if (!result.canceled) {
        setDocument(result.assets[0]);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Dokumen gagal dipilih.");
    }
  };

  const formatSize = (size?: number) => {
    if (size === undefined) return "Tidak tersedia";
    if (size < 1024) return `${size} B`;
    if (size < 1024 * 1024) return `${(size / 1024).toFixed(2)} KB`;
    return `${(size / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <ScrollView style={s.page} contentContainerStyle={s.content}>
      <Pressable onPress={() => router.back()}><Text style={s.back}>‹ Kembali</Text></Pressable>
      <Text style={s.title}>Document Picker</Text>
      <Text style={s.subtitle}>Pilih satu dokumen dari perangkat. Jika pemilihan dibatalkan, data sebelumnya tidak diubah.</Text>
      <Pressable style={s.button} onPress={pickDocument}><Text style={s.buttonText}>Pilih Dokumen</Text></Pressable>
      {error ? <Text style={s.error}>{error}</Text> : null}
      {document ? (
        <View style={s.card}>
          <Text style={s.label}>Informasi dokumen</Text>
          <Text style={s.value}>Nama: {document.name}</Text>
          <Text style={s.value}>Ukuran: {formatSize(document.size)}</Text>
          <Text style={s.value}>MIME type: {document.mimeType ?? "Tidak tersedia"}</Text>
          <Text style={s.label}>URI</Text>
          <Text selectable style={s.value}>{document.uri}</Text>
        </View>
      ) : (
        <View style={s.card}><Text style={s.muted}>Belum ada dokumen yang dipilih.</Text></View>
      )}
    </ScrollView>
  );
}
