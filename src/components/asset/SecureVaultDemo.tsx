
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  Text,
  TextInput,
  View,
  Platform,
} from "react-native";
import * as SecureStore from "expo-secure-store";

const DEMO_TOKEN_KEY = "smart_qr_demo_token";

async function saveToken(value: string) {
  if (Platform.OS === "web") {
    localStorage.setItem(DEMO_TOKEN_KEY, value);
  } else {
    await SecureStore.setItemAsync(DEMO_TOKEN_KEY, value);
  }
}

async function readToken() {
  if (Platform.OS === "web") {
    return localStorage.getItem(DEMO_TOKEN_KEY);
  }
  return await SecureStore.getItemAsync(DEMO_TOKEN_KEY);
}

async function deleteToken() {
  if (Platform.OS === "web") {
    localStorage.removeItem(DEMO_TOKEN_KEY);
  } else {
    await SecureStore.deleteItemAsync(DEMO_TOKEN_KEY);
  }
}

export default function SecureVaultDemo() {
  const [token, setToken] = useState("");
  const [result, setResult] = useState("Belum ada operasi.");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  const addHistory = (message: string) => {
    const time = new Date().toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    setHistory((current) => [`${time} — ${message}`, ...current]);
  };

  const run = async (action: "save" | "read" | "delete") => {
    setLoading(true);

    try {
      if (action === "save") {
        if (!token.trim()) {
          throw new Error("Masukkan token demo terlebih dahulu.");
        }

        await saveToken(token.trim());
        setResult("Token demo berhasil disimpan.");
        addHistory("Token berhasil disimpan.");
      } else if (action === "read") {
        const saved = await readToken();

        setResult(
          saved ? `Token ditemukan: ${saved}` : "Belum ada token tersimpan."
        );

        addHistory(
          saved ? "Token berhasil dibaca." : "Tidak ditemukan token tersimpan."
        );
      } else {
        await deleteToken();
        setToken("");
        setResult("Token demo berhasil dihapus.");
        addHistory("Token berhasil dihapus.");
      }
    } catch (error) {
      setResult(error instanceof Error ? error.message : "Operasi gagal.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View
      style={{
        backgroundColor: "#0F172A",
        padding: 18,
        borderRadius: 16,
        margin: 20,
      }}
    >
      <Text style={{ color: "white", fontSize: 18, fontWeight: "800" }}>
        Secure Vault Demo
      </Text>

      <TextInput
        value={token}
        onChangeText={setToken}
        placeholder="Token percobaan (bukan password)"
        placeholderTextColor="#64748B"
        autoCapitalize="none"
        style={{
          color: "white",
          borderColor: "#334155",
          borderWidth: 1,
          borderRadius: 10,
          padding: 12,
          marginVertical: 12,
        }}
      />

      <View style={{ flexDirection: "row", gap: 8 }}>
        {(["save", "read", "delete"] as const).map((action) => (
          <Pressable
            key={action}
            disabled={loading}
            onPress={() => run(action)}
            style={{
              flex: 1,
              backgroundColor: "#0E7490",
              padding: 12,
              borderRadius: 9,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "white", fontWeight: "700" }}>
              {action === "save"
                ? "Simpan"
                : action === "read"
                  ? "Baca"
                  : "Hapus"}
            </Text>
          </Pressable>
        ))}
      </View>

      {loading && (
        <ActivityIndicator color="#22D3EE" style={{ marginTop: 12 }} />
      )}

      <Text style={{ color: "#A5F3FC", marginTop: 12 }}>{result}</Text>

      <View
        style={{
          marginTop: 20,
          paddingTop: 14,
          borderTopWidth: 1,
          borderTopColor: "#334155",
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 16,
            fontWeight: "800",
            marginBottom: 10,
          }}
        >
          History Aktivitas
        </Text>

        {history.length === 0 ? (
          <Text style={{ color: "#94A3B8" }}>
            Belum ada riwayat aktivitas.
          </Text>
        ) : (
          history.map((item, index) => (
            <Text
              key={`${index}-${item}`}
              style={{
                color: "#A5F3FC",
                fontSize: 13,
                marginBottom: 8,
                lineHeight: 20,
              }}
            >
              • {item}
            </Text>
          ))
        )}
      </View>
    </View>
  );
}
