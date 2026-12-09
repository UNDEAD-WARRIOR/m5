# Modul 5 – Device Access (Integrasi pada Smart QR Onboarding)

## Tujuan
Modul 5 diintegrasikan ke proyek Modul 4 yang sudah ada. Fitur autentikasi, dashboard, dan fitur Modul 4 dipertahankan.

## Instalasi library
Jalankan dari folder proyek:

```bash
npx expo install expo-location expo-document-picker expo-camera
```

`expo-device` sudah tersedia pada `package.json` proyek sebelumnya, sehingga digunakan sebagai library Device Access tambahan sesuai kriteria tugas pekan demo.

## Navigasi
Dari dashboard pilih **Modul 5 - Device Access**. Halaman tersebut menyediakan empat fitur:
- Location / GPS
- Document Picker
- Camera Access
- Device Information (library tambahan: expo-device)

## Alur logika dan hubungan dengan materi modul

### 1. Location / GPS
1. Pengguna menekan tombol Ambil Lokasi.
2. `requestForegroundPermissionsAsync()` meminta izin lokasi foreground.
3. Jika izin tidak diberikan, pesan penolakan ditampilkan dan proses berhenti.
4. Jika izin diberikan, `getCurrentPositionAsync()` mengambil posisi.
5. Hasil `LocationObject` disimpan dengan `setLocation`.
6. UI menampilkan `coords.latitude`, `coords.longitude`, dan `coords.accuracy`.
7. State awal `location` adalah `null`; conditional rendering menampilkan pesan awal sampai lokasi berhasil diambil.

### 2. Document Picker
1. Pengguna menekan Pilih Dokumen.
2. `getDocumentAsync()` membuka UI pemilih dokumen sistem.
3. Jika `result.canceled` bernilai true, state tidak diubah.
4. Jika tidak dibatalkan, data file diambil dari `result.assets[0]`.
5. `DocumentPickerAsset` disimpan ke state `document`.
6. UI menampilkan `name`, `size`, `mimeType`, dan `uri`.

### 3. Camera Access
1. `useCameraPermissions()` membaca status izin kamera dan menyediakan fungsi meminta izin.
2. Jika status permission belum tersedia, indikator loading ditampilkan.
3. Jika izin belum diberikan, UI menampilkan tombol Berikan Izin Kamera.
4. Jika izin diberikan, `CameraView` menampilkan preview kamera.
5. State `facing` menentukan kamera yang digunakan (`front` atau `back`).
6. Tombol Ganti Kamera mengubah state sehingga `CameraView` berpindah kamera.
7. `CameraView` diberi `flex: 1` agar memiliki ruang tampilan.

### 4. Device Information – library tambahan
`expo-device` membaca informasi umum perangkat seperti brand, model, manufacturer, jenis perangkat, sistem operasi, versi OS, dan apakah aplikasi berjalan pada perangkat fisik.

## Pengujian yang perlu dilakukan
- Location: izin diberikan, izin ditolak, dan tampilan awal sebelum lokasi diambil.
- Document Picker: file berhasil dipilih dan pemilihan dibatalkan.
- Camera: izin diberikan, izin ditolak, dan pergantian kamera depan/belakang beberapa kali.
- Device Information: jalankan pada perangkat fisik untuk melihat informasi perangkat sebenarnya.

## Catatan demo
Uji Location dan Camera pada perangkat Android/iOS fisik melalui Expo Go. Dukungan browser berbeda dari perangkat fisik, terutama untuk permission dan hardware. Jangan menganggap fitur gagal hanya karena browser desktop tidak memiliki akses perangkat yang sama.
