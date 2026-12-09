# Smart QR Onboarding - Persiapan Tugas Minggu Demo Modul 4

Proyek ini melanjutkan aplikasi Modul 3 dan menambahkan materi Modul 4 sesuai PDF praktikum.

## Konfigurasi wajib sebelum dijalankan

1. Buat/siapkan project Supabase.
2. Salin `.env.example` menjadi `.env`.
3. Isi `EXPO_PUBLIC_SUPABASE_URL` dan `EXPO_PUBLIC_SUPABASE_ANON_KEY` dari Project Settings > API pada dashboard Supabase. Jangan pernah memasukkan `service_role` key ke aplikasi.
4. Di Supabase Authentication > Providers > Email, matikan Confirm Email untuk pengujian lab jika ingin akun langsung dapat masuk.
5. Buka SQL Editor dan jalankan seluruh isi `sql/modul4_setup.sql`.
6. Jalankan `npm install`, lalu `npx expo install @supabase/supabase-js expo-secure-store`, kemudian `npx expo start`.

## Implementasi Modul 4

- Codelab 1: `src/components/asset/SecureVaultDemo.tsx` dan route `/secure-vault` menyimpan, membaca, serta menghapus token demo dengan `expo-secure-store`.
- Codelab 2: `src/lib/supabase.ts` membuat satu singleton Supabase client. Native menggunakan SecureStore sebagai adapter sesi; web memakai localStorage karena SecureStore tidak mendukung web.
- Codelab 3: `src/app/(auth)/login.tsx` menangani Sign Up, Sign In, metadata `callsign`, validasi `.trim()`, loading, error, dan pencegahan multiple submission.
- Codelab 4: `src/context/AuthContext.tsx` memulihkan sesi saat startup dan berlangganan `onAuthStateChange`. `src/app/_layout.tsx` menggunakan `useSegments()` untuk melindungi route.
- Codelab 5: `src/app/missions.tsx` menjalankan SELECT, INSERT, UPDATE, DELETE, pull-to-refresh, loading/error state, optimistic UI, dan mengandalkan RLS.
- SQL dan kebijakan RLS: `sql/modul4_setup.sql`. Setiap baris `missions` memiliki `owner_id` yang harus sama dengan `auth.uid()`.

## Skenario demo

1. Buka aplikasi tanpa login: harus diarahkan ke halaman login.
2. Daftar akun A dengan email, password minimal 6 karakter, dan callsign.
3. Login akun A, masuk ke Home.
4. Buka Secure Vault Demo, uji Simpan, Baca, dan Hapus token percobaan.
5. Buka Organization Missions, buat dua misi dan tunjukkan daftar cloud.
6. Refresh halaman, ubah status misi, lalu hapus salah satu misi.
7. Refresh browser/aplikasi: sesi harus tetap aktif pada native melalui SecureStore.
8. Logout: aplikasi harus kembali ke login.
9. Daftar/login akun B: daftar misi akun A tidak boleh terlihat. Buat satu misi akun B.
10. Login kembali akun A: hanya misi akun A yang terlihat. Ini membuktikan isolasi RLS.

## Catatan penting

- Jangan menyimpan password atau token autentikasi secara manual di AsyncStorage.
- SecureStore demo memakai token dummy untuk pembelajaran; sesi Supabase disimpan otomatis melalui adapter di `lib/supabase.ts`.
- `.env` tidak disertakan dalam ZIP karena credential berasal dari project pribadi/kelompok.
- Koneksi Supabase, migrasi SQL, dan pengujian multi-akun tetap harus dilakukan menggunakan project Supabase milik kelompok.
- Codelab 5 pada PDF menyebut CRUD lengkap. Implementasi ini menyediakan SELECT, INSERT, UPDATE status, dan DELETE.
