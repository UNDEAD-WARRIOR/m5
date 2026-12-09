# Smart QR Onboarding - Implementasi Modul 3

Project ini mempertahankan tampilan utama Smart QR Onboarding dan menambahkan penerapan materi Modul 3: asynchronous programming, Promise, async/await, .then(), API call, Interface, serta loading/error handling.

## API yang digunakan

Project menggunakan DummyJSON API publik:
- `https://dummyjson.com/users?limit=6` untuk data anggota.
- `https://dummyjson.com/posts?limit=3` untuk data berita/post.
- `https://dummyjson.com/users/{id}` untuk mengambil detail anggota favorit.

Data tersebut benar-benar diambil melalui HTTP GET request. DummyJSON adalah API contoh, jadi data anggota dan post bukan data organisasi sungguhan. Untuk produksi, endpoint dapat diganti dengan backend organisasi.

## Struktur file tambahan

- `src/types/member.ts`: Interface `Member` untuk data anggota.
- `src/types/news.ts`: Interface `NewsItem` untuk data berita.
- `src/types/api.ts`: Interface generik `ApiResponse<T>` dan `ApiError`.
- `src/services/api.ts`: custom Promise `requestJson<T>()`, memakai `resolve()` saat berhasil dan `reject()` saat gagal.
- `src/services/memberService.ts`: custom async function dengan `async/await` untuk mengambil anggota.
- `src/services/newsService.ts`: pengambilan berita menggunakan `.then()` dan `.catch()`.
- `src/services/favoriteService.ts`: menyimpan ID favorit menggunakan AsyncStorage.
- `src/utils/delay.ts`: contoh Promise untuk jeda asynchronous.
- `src/components/Loading.tsx`: indikator loading.
- `src/components/ErrorMessage.tsx`: pesan error dan tombol coba lagi.
- `src/components/MemberCard.tsx`: komponen kartu anggota dengan tombol favorit.
- `src/components/NewsCard.tsx`: komponen kartu berita.
- `src/app/_layout.tsx`: konfigurasi navigasi Expo Router.
- `src/app/members.tsx`: halaman daftar anggota dari API.
- `src/app/favorite.tsx`: halaman favorit yang tersimpan secara lokal.

## Instalasi dan menjalankan

Jalankan dari folder project yang memiliki `package.json`:

```bash
npm install
npx expo install @react-native-async-storage/async-storage
npx expo start
```

Bila ingin menjalankan versi web:

```bash
npx expo start --web
```

Pastikan perangkat/emulator memiliki koneksi internet karena data anggota dan berita diambil dari API publik.

## Alur data

1. Home dibuka, lalu `loadDashboardData()` dipanggil.
2. `getMembers()` menunggu `delay()` lalu menjalankan `requestJson()`.
3. `requestJson()` mengirim HTTP GET menggunakan `fetch()`.
4. Jika respons berhasil, `resolve()` mengembalikan JSON; jika gagal, `reject()` mengirim error.
5. `getMembers()` memakai `await` untuk menunggu hasil dan mengembalikan array `Member[]`.
6. Berita dimuat melalui `getLatestNews()` yang memproses Promise menggunakan `.then()`.
7. UI menampilkan loading saat proses berjalan dan pesan error jika request gagal.
8. Tombol bintang menyimpan/menghapus ID anggota di AsyncStorage. Halaman Favorites mengambil kembali detail anggota dari API.

## Poin demo yang perlu diperlihatkan

1. Buka Home dan tunjukkan jumlah anggota dari API.
2. Buka Members dan tunjukkan nama/email yang berasal dari respons API.
3. Tekan bintang pada salah satu anggota.
4. Buka Favorites, lalu tunjukkan data tetap tersimpan setelah berpindah halaman atau aplikasi dibuka ulang.
5. Tunjukkan Latest News yang berasal dari endpoint posts.
6. Jelaskan `requestJson()` sebagai custom Promise, `resolve()` untuk sukses, `reject()` untuk gagal, `getMembers()` sebagai async/await, dan `getLatestNews()` sebagai `.then()`.
7. Untuk menunjukkan error handling, matikan koneksi internet lalu tekan Refresh Data API. Aplikasi harus menampilkan pesan error, bukan berhenti/crash.

## Catatan kesesuaian modul

- External API + Interface: `memberService.ts`, `newsService.ts`, `types/`.
- Custom & pre-built async function: `getMembers()`, `getMemberById()`, `fetch()`.
- `.then()`, `.resolve()`, `.reject()`: `newsService.ts` dan `services/api.ts`.
- Codelab modul juga memperkenalkan AsyncStorage untuk favorit; implementasi ini menggunakan AsyncStorage untuk menyimpan ID anggota favorit.

Jumlah API Members pada dashboard kini mengikuti jumlah data anggota yang berhasil dimuat. Angka Events (5) dan Onboarding Progress (75%) masih berupa contoh UI dari desain awal. Data pada bagian Members dan Latest News berasal dari API.
