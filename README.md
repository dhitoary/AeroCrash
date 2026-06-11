# AeroCrash

AeroCrash adalah aplikasi seluler pendeteksi kecelakaan sepeda motor profesional dan sistem peringatan darurat untuk Android, dibangun menggunakan arsitektur React Native yang tangguh.

## Fitur Utama
- **Deteksi Kecelakaan Waktu Nyata**: Memanfaatkan Accelerometer dan Gyroscope dengan pembaruan interval 50ms untuk presisi tinggi.
- **Perhitungan Dampak (SMV)**: Menghitung Total Gaya G (Signal Magnitude Vector) berdasarkan vektor 3 sumbu untuk menentukan keparahan insiden.
- **Peringatan Hitung Mundur Darurat**: Hitung mundur 30 detik memberikan kesempatan kepada pengguna untuk membatalkan alarm darurat dengan tombol "SAYA AMAN" jika tidak ada cedera.
- **Pesan Darurat Otomatis (SMS & WhatsApp API)**: Mengirimkan SMS ke kontak darurat beserta lokasi koordinat GPS presisi melalui URL Google Maps.
- **Penyimpanan Profil Pengguna Berbasis Awan**: Menggunakan Firebase Firestore dan Authentication untuk mengelola profil medis pengguna (Golongan Darah, Riwayat Medis) dan relasi kontak darurat.

## Persyaratan Prasyarat
- [Node.js](https://nodejs.org/) (versi 16 atau lebih baru) disarankan.
- [Android Studio](https://developer.android.com/studio) (beserta Android SDK dan Emulator yang telah dikonfigurasi).
- React Native CLI atau Expo CLI.

## Instalasi dan Menjalankan Aplikasi

1. **Kloning Repositori**
   ```bash
   git clone <url-repositori-anda>
   cd AeroCrash
   ```

2. **Instalasi Dependensi**
   Jalankan perintah berikut di terminal:
   ```bash
   npm install
   ```

3. **Menjalankan di Android**
   Pastikan emulator Android berjalan atau perangkat fisik Anda terhubung dengan *USB Debugging* diaktifkan.
   ```bash
   npx expo start
   ```
   *(Buka aplikasi menggunakan Expo Go pada perangkat, atau gunakan Dev Client khusus untuk dukungan modul asli jika di-build secara lokal.)*

## Pengaturan Variabel Lingkungan
Buat file `firebaseConfig.js` di dalam direktori `/src/config` dan isi dengan kredensial Firebase Authentication dan Firestore Anda:
```javascript
export const firebaseConfig = {
  apiKey: "KUNCI_API_ANDA",
  authDomain: "DOMAIN_AUTH_ANDA",
  projectId: "ID_PROYEK_ANDA",
  storageBucket: "BUCKET_PENYIMPANAN_ANDA",
  messagingSenderId: "ID_PENGIRIM_PESAN_ANDA",
  appId: "ID_APLIKASI_ANDA"
};
```

## Algoritma Deteksi Kecelakaan
Aplikasi AeroCrash menggunakan logika deteksi berbasis sensor perangkat keras ganda (Accelerometer + Gyroscope) untuk meminimalisasi alarm palsu (false positives):
1. **Pemantauan Cepat**: Sensor Accelerometer dan Gyroscope akan memantau pada frekuensi **50 milidetik** untuk menangkap guncangan atau lonjakan secara mendetail.
2. **Kalkulasi SMV (Signal Magnitude Vector)**: Aplikasi akan menghitung nilai SMV/Total G-Force secara langsung setiap kali data Accelerometer diperbarui, menggunakan persamaan `G = sqrt(x^2 + y^2 + z^2)`.
3. **Pemicu Ambang Batas**: 
   - Anomali dipicu ketika **Gaya G menembus angka 3.0G** DAN nilai Gyroscope mengindikasikan bahwa terdapat perubahan orientasi (kemiringan) sebesar **> 70 derajat**.
   - Kondisi tersebut harus dapat divalidasi dan konsisten bertahan selama **3 detik berturut-turut** untuk menyaring kegiatan seperti pengereman mendadak atau guncangan jalan biasa.
4. **Alur Eksekusi Darurat**: Saat sistem tervalidasi, layar Timer Hitung Mundur (30 detik) akan ditampilkan. Jika durasi habis tanpa konfirmasi "SAYA AMAN", sistem akan mengekstrak koordinat Lintang (Latitude) dan Bujur (Longitude) melalui modul geolokasi, kemudian merakit pesan bahaya beserta tautan Google Maps untuk didistribusikan ke daftar kontak darurat.

## Kontak / Pengelola
- **Pengembang Utama**: Senior Android & React Native Developer
- **Email**: dukungan@aerocrash.id
