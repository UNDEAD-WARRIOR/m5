import { createClient } from "@supabase/supabase-js";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "Supabase belum dikonfigurasi. Isi EXPO_PUBLIC_SUPABASE_URL dan EXPO_PUBLIC_SUPABASE_ANON_KEY pada file .env.",
  );
}

// Native: token disimpan di Android Keystore/iOS Keychain melalui SecureStore.
// Web: SecureStore tidak tersedia, sehingga digunakan localStorage sebagai fallback.

const secureStorage = {
  getItem: (key: string): Promise<string | null> =>
    Platform.OS === "web"
      ? Promise.resolve(
          typeof localStorage === "undefined"
            ? null
            : localStorage.getItem(key),
        )
      : SecureStore.getItemAsync(key),

  setItem: (key: string, value: string): Promise<void> =>
    Platform.OS === "web"
      ? Promise.resolve(
          typeof localStorage === "undefined"
            ? undefined
            : localStorage.setItem(key, value),
        )
      : SecureStore.setItemAsync(key, value),

  removeItem: (key: string): Promise<void> =>
    Platform.OS === "web"
      ? Promise.resolve(
          typeof localStorage === "undefined"
            ? undefined
            : localStorage.removeItem(key),
        )
      : SecureStore.deleteItemAsync(key),
};

export const supabase = createClient(
  supabaseUrl || "https://placeholder.supabase.co",
  supabaseAnonKey || "placeholder-anon-key",
  {
    auth: {
      storage: secureStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  },
);
