import { useState } from "react";
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { supabase } from "../../lib/supabase";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [callsign, setCallsign] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAuth = async () => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanCallsign = callsign.trim();
    if (!cleanEmail || !password || (isRegistering && !cleanCallsign)) {
      setError("Lengkapi semua kolom yang diperlukan.");
      return;
    }
    if (password.length < 6) {
      setError("Kata sandi minimal 6 karakter.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      if (isRegistering) {
        const { error: authError } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: { data: { callsign: cleanCallsign } },
        });
        if (authError) throw authError;
        Alert.alert("Pendaftaran berhasil", "Akun berhasil dibuat. Silakan masuk.");
        setIsRegistering(false);
        setPassword("");
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email: cleanEmail, password });
        if (authError) throw authError;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Autentikasi gagal. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = { backgroundColor: "#0F172A", color: "white", borderWidth: 1, borderColor: "#334155", borderRadius: 12, padding: 14, marginTop: 8 } as const;
  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1, backgroundColor: "#020617" }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: "center", padding: 24 }} keyboardShouldPersistTaps="handled">
        <View style={{ marginBottom: 28 }}>
          <Text style={{ color: "#22D3EE", fontSize: 13, fontWeight: "800", letterSpacing: 2 }}>SMART QR ONBOARDING</Text>
          <Text style={{ color: "white", fontSize: 32, fontWeight: "900", marginTop: 10 }}>{isRegistering ? "Buat Akun" : "Selamat Datang"}</Text>
          <Text style={{ color: "#94A3B8", marginTop: 8 }}>Masuk untuk mengakses dashboard organisasi.</Text>
        </View>
        {isRegistering && <View style={{ marginBottom: 14 }}><Text style={{ color: "#CBD5E1" }}>Callsign / Nama Pengguna</Text><TextInput value={callsign} onChangeText={setCallsign} placeholder="Contoh: Farrel" placeholderTextColor="#64748B" autoCapitalize="words" style={inputStyle} /></View>}
        <View style={{ marginBottom: 14 }}><Text style={{ color: "#CBD5E1" }}>Email</Text><TextInput value={email} onChangeText={setEmail} placeholder="nama@email.com" placeholderTextColor="#64748B" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} style={inputStyle} /></View>
        <View style={{ marginBottom: 18 }}><Text style={{ color: "#CBD5E1" }}>Kata Sandi</Text><TextInput value={password} onChangeText={setPassword} placeholder="Minimal 6 karakter" placeholderTextColor="#64748B" secureTextEntry autoCapitalize="none" style={inputStyle} /></View>
        {!!error && <Text accessibilityRole="alert" style={{ color: "#FCA5A5", marginBottom: 14 }}>{error}</Text>}
        <Pressable disabled={loading} onPress={handleAuth} style={{ backgroundColor: loading ? "#155E75" : "#0891B2", padding: 16, borderRadius: 12, alignItems: "center" }}>
          {loading ? <ActivityIndicator color="white" /> : <Text style={{ color: "white", fontWeight: "800" }}>{isRegistering ? "Daftar" : "Masuk"}</Text>}
        </Pressable>
        <Pressable disabled={loading} onPress={() => { setIsRegistering((v) => !v); setError(""); }} style={{ padding: 16, alignItems: "center" }}>
          <Text style={{ color: "#67E8F9" }}>{isRegistering ? "Sudah punya akun? Masuk" : "Belum punya akun? Daftar di sini"}</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
