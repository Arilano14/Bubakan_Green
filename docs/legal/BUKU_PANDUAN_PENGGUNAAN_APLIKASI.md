# BUKU PANDUAN PENGGUNAAN APLIKASI (USER MANUAL)
## BUBAKAN GREEN — Versi 1.0.0
### Sistem Informasi Urban Farming dan Taman Toga Kelurahan Bubakan

---

**Identitas Dokumen:**
- **Judul Program Komputer:** BUBAKAN GREEN
- **Versi Aplikasi:** 1.0.0
- **Pencipta / Pengembang:** Arilano Excelovell Pinem
- **Pihak Pendukung:** KKN GIAT 17 Universitas Negeri Semarang
- **Penerima Manfaat:** Pemerintah Kelurahan Bubakan, Kota Semarang
- **Peruntukan Dokumen:** Lampiran Resmi Permohonan Pencatatan Hak Cipta (DJKI Kemenkumham RI) & Buku Panduan Operasional Lapangan

---

## DAFTAR ISI

1. [BAB I: PENDAHULUAN](#bab-i-pendahuluan)
   - 1.1 Latar Belakang & Tujuan
   - 1.2 Sasaran Pengguna
   - 1.3 Kebutuhan Sistem Minimum
2. [BAB II: INSTALASI DAN MEMULAI APLIKASI](#bab-ii-instalasi-dan-memulai-aplikasi)
   - 2.1 Mengunduh Berkas APK Resmi
   - 2.2 Langkah-Langkah Pemasangan di Android
   - 2.3 Izin Akses Perangkat
3. [BAB III: PANDUAN PENGGUNA UMUM (WARGA & WISATAWAN)](#bab-iii-panduan-pengguna-umum-warga--wisatawan)
   - 3.1 Antarmuka Beranda Utama
   - 3.2 Pemindaian Kode QR di Kebun Fisik
   - 3.3 Perpustakaan Botani (Katalog Tanaman)
   - 3.4 Halaman Detail Tanaman & Fitur Audio
   - 3.5 Modul Kuis Edukatif Interaktif
   - 3.6 Direktori Jelajah Kebun & Navigasi Rute
4. [BAB IV: PANDUAN PENGELOLA (ADMINISTRATOR & KADER KELURAHAN)](#bab-iv-panduan-pengelola-administrator--kader-kelurahan)
   - 4.1 Akses Masuk Menu Manajemen (Login Admin)
   - 4.2 Dasbor Inventaris Lingkungan
   - 4.3 Mengelola Data Tanaman (Tambah, Edit, Hapus)
   - 4.4 Mengelola Data Lahan & Koordinat GPS
   - 4.5 Generator Kode QR Resmi Siap Cetak
5. [BAB V: PANDUAN WEBSITE PENDAMPING (WEB FALLBACK)](#bab-v-panduan-website-pendamping-web-fallback)
   - 5.1 Akses Website Publik
   - 5.2 Alur Pemindaian Tanpa Aplikasi
6. [BAB VI: PANDUAN PEMECAHAN MASALAH (TROUBLESHOOTING)](#bab-vi-panduan-pemecahan-masalah-troubleshooting)

---

## BAB I: PENDAHULUAN

### 1.1 Latar Belakang & Tujuan
**BUBAKAN GREEN** adalah sistem informasi botani terintegrasi yang menggabungkan aplikasi mobile berbasis Android dengan website publik. Sistem ini dikembangkan untuk mendokumentasikan, mengelola, dan mempublikasikan data tanaman obat keluarga (TOGA) serta sentra pertanian perkotaan (*Urban Farming*) di Kelurahan Bubakan, Kecamatan Mijen, Kota Semarang.

**Tujuan Pengembangan:**
1. Menyediakan ensiklopedia digital terverifikasi mengenai tanaman pangan dan obat herbal lokal.
2. Memberikan panduan interaktif bagi warga dalam merawat tanaman pekarangan mandiri.
3. Mempermudah kader lingkungan dalam menginventarisasi komoditas kebun di tingkat Rukun Warga (RW).
4. Menghubungkan kebun fisik warga dengan teknologi pemindaian kode QR di lapangan (*Phygital Concept*).

<div align="center">
  <img src="../../PPT/Fokus%20Aplikasi.jpg" alt="Fokus Aplikasi Bubakan Green" width="90%" />
  <p><em>Gambar 1.1: Fokus dan Pilar Fungsional Sistem Bubakan Green</em></p>
</div>

### 1.2 Sasaran Pengguna
Sistem ini dirancang untuk dua kelompok pengguna:
1. **Pengguna Umum (Warga, Pelajar, Wisatawan):** Mengakses katalog botani, memindai QR code tanaman, mendengarkan pelafalan audio Mandarin, menguji wawasan via kuis, dan mencari lokasi kebun di peta.
2. **Pengelola (Aparat Kelurahan & Kader Kebun RW):** Memiliki hak akses khusus untuk memperbarui stok tanaman, mengedit informasi kebun, menambah dokumentasi foto, dan mencetak kode QR resmi.

### 1.3 Kebutuhan Sistem Minimum
- **Perangkat Mobile:** Smartphone Android versi 8.0 (Oreo / API Level 26) ke atas.
- **Memori & Penyimpanan:** RAM minimum 2 GB, ruang penyimpanan kosong minimum 100 MB.
- **Konektivitas:** Bekerja optimal secara offline (*Offline-First*). Koneksi internet diperlukan saat sinkronisasi data cloud pertama kali atau pembukaan rute Google Maps.
- **Kamera:** Minimum resolusi 5 MP dengan autofokus untuk pemindaian kode QR.
- **Peramban Web (Alternatif):** Google Chrome, Mozilla Firefox, Safari, atau Microsoft Edge versi modern.

---

## BAB II: INSTALASI DAN MEMULAI APLIKASI

### 2.1 Mengunduh Berkas APK Resmi
Aplikasi Android disalurkan secara resmi dalam bentuk berkas paket instalasi (*Android Package Kit* / APK).
1. Buka peramban di ponsel Anda (Chrome/Firefox/Browser bawaan).
2. Kunjungi tautan unduh langsung resmi berikut:  
   👉 **[Unduh Bubakan-Green.apk (Versi 1.0.0)](https://www.dropbox.com/scl/fi/5f0307as5awimpj0h8iar/Bubakan-Green.apk?rlkey=bc2j9f4g51b0sq70o8u0n7lrj&st=48c5cbaq&dl=1)**  
   *(Ukuran berkas: ~36.6 MB / 36.588.219 bytes)*.
3. Tunggu hingga proses unduhan selesai sepenuhnya di bilah notifikasi ponsel.

### 2.2 Langkah-Langkah Pemasangan di Android
1. Buka berkas unduhan **`Bubakan-Green.apk`** melalui bilah notifikasi atau melalui aplikasi **File Manager / Pengelola File > Unduhan (Downloads)**.
2. Jika muncul peringatan keamanan sistem:  
   *"Demi keamanan, ponsel Anda tidak diizinkan memasang aplikasi yang tidak dikenal dari sumber ini"*  
   - Ketuk menu **Setelan (Settings)**.
   - Aktifkan tombol **Izinkan dari sumber ini (Allow from this source)**.
   - Kembali ke layar sebelumnya dan ketuk tombol **Instal (Install)**.
3. Tunggu sistem Android menyelesaikan proses verifikasi dan pemasangan.
4. Ketuk **Buka (Open)** untuk langsung menjalankan aplikasi, atau ketuk **Selesai (Done)**. Ikon aplikasi *Bubakan Green* kini telah muncul di layar utama ponsel Anda.

### 2.3 Izin Akses Perangkat
Saat pertama kali membuka fitur tertentu, aplikasi akan meminta izin akses sistem:
- **Izin Kamera (Google Code Scanner):** Digunakan saat pengguna menekan tombol *Pindai Label QR*. Pemindaian menggunakan API aman Google Play Services yang hanya membaca barcode tanpa menyimpan foto ke memori pribadi.
- **Izin Lokasi (GPS):** Digunakan saat membuka peta kebun atau saat Admin menentukan koordinat lahan baru di lapangan.

---

## BAB III: PANDUAN PENGGUNA UMUM (WARGA & WISATAWAN)

<div align="center">
  <img src="../../PPT/Alur%20Aplikasi.jpg" alt="Alur Pengoperasian Aplikasi Bubakan Green" width="90%" />
  <p><em>Gambar 3.1: Alur Pengoperasian Pengguna Umum dan Pengelola</em></p>
</div>

### 3.1 Antarmuka Beranda Utama
Setelah membuka aplikasi, pengguna langsung disambut di halaman Beranda:
1. **Kartu Sapaan (*Greeting Card*):** Menampilkan salam hangat dan maskot tunas daun *Si Hijau*.
2. **Tombol "Mulai Jelajah":** Menuntun pengguna menuju direktori katalog botani.
3. **Tombol "Pindai Label QR":** Membuka pemindai kamera untuk mendeteksi tanaman di kebun fisik.
4. **Rekapitulasi Sentra Kebun:** Ringkasan statistik jumlah kebun aktif di wilayah Kelurahan Bubakan (total lahan, jumlah Urban Farming pangan, dan jumlah Taman Toga herbal).

<div align="center">
  <img src="../../PPT/FItur%20Katalog%20tanaman.jpg" alt="Tampilan Beranda, Katalog, Detail Tanaman, dan Jelajah Kebun" width="95%" />
  <p><em>Gambar 3.2: Tampilan Antarmuka Pengguna (Beranda, Katalog, Detail, dan Kebun)</em></p>
</div>

### 3.2 Pemindaian Kode QR di Kebun Fisik
Di setiap bedengan tanaman percontohan warga, telah terpasang plang barcode QR Code.
1. Pada Beranda aplikasi, ketuk tombol **Pindai Label QR**.
2. Arahkan kamera ponsel tepat ke arah stiker/plang kode QR yang terpasang di dekat tanaman.
3. Sistem secara otomatis membaca kode dan langsung membuka **Halaman Detail Tanaman** yang bersangkutan dalam hitungan detik tanpa perlu mengetik manual.

### 3.3 Perpustakaan Botani (Katalog Tanaman)
Untuk melihat daftar seluruh tanaman yang ada di Kelurahan Bubakan:
1. Ketuk tab menu **Katalog** pada bilah navigasi bawah ponsel.
2. Terdapat **32 Spesies Tanaman** terdaftar (termasuk tanaman obat seperti Jahe, Kunyit, Temulawak, serta sayuran pekarangan seperti Cabai, Kangkung, Pakcoy, Tomat).
3. **Bilah Pencarian (*Search Bar*):** Ketik nama tanaman yang dicari (contoh: *"sereh"*, *"kemangi"*, atau *"bayam"*), daftar akan tersaring secara otomatis.
4. Ketuk kartu tanaman untuk membaca informasi lengkapnya.

### 3.4 Halaman Detail Tanaman & Fitur Audio
Halaman ini menyajikan informasi botani komprehensif:
1. **Identitas Tanaman:** Foto beresolusi tinggi, nama lokal Indonesia, dan nama ilmiah (Latin).
2. **Pelafalan Bahasa Mandarin:** Menampilkan aksara Hanzi, ejaan fonetik Pinyin, dan tombol pemutar audio interaktif (berwarna hijau bulat). Ketuk tombol tersebut untuk mendengarkan pengucapan nama tanaman secara tepat dalam bahasa Mandarin.
3. **Fakta Unik (*Fun Fact*):** Ulasan menarik mengenai keunikan ilmiah dan asal-usul tanaman.
4. **Karakteristik & Morfologi:** Penjelasan struktur batang, daun, bunga, dan rimpang.
5. **Khasiat Kesehatan & Panduan Rawat:** Manfaat herbal tradisional dan kebutuhan air/cahaya matahari.
6. **Tombol Kuis Tanaman:** Di bagian bawah layar, terdapat tombol **"Selesai Mengenal Tanaman"** untuk memulai kuis evaluasi materi.

### 3.5 Modul Kuis Edukatif Interaktif
Fitur kuis dirancang untuk menguji pemahaman pengguna seputar tanaman yang baru dipelajari:

<div align="center">
  <img src="../../PPT/Fitur%20Kuis.jpg" alt="Alur Kuis Edukatif Interaktif" width="85%" />
  <p><em>Gambar 3.3: Layar Pertanyaan Pilihan Ganda dan Hasil Evaluasi Kuis</em></p>
</div>

1. Dari halaman detail tanaman, gulir ke bawah dan ketuk tombol hijau **"Selesai Mengenal Tanaman"**.
2. Muncul pertanyaan pilihan ganda (A, B, C) seputar bentuk daun, khasiat, atau teknik tanam.
3. Pilih salah satu jawaban, lalu ketuk **"Konfirmasi Jawaban"**.
4. Suara instan (*sound effect*) akan memberitahukan apakah jawaban Anda benar (*chime* ceria) atau salah (*soft tone*).
5. Selesaikan rangkaian soal (progres soal tampil di bagian atas).
6. Di akhir kuis, muncul **Layar Skor Hasil Kuis (0–100)** lengkap dengan karakter maskot apresiasi. Pengguna dapat memilih tombol **"Coba Lagi"** atau **"Kembali ke Materi"**.

### 3.6 Direktori Jelajah Kebun & Navigasi Rute
1. Ketuk tab menu **Lokasi** pada bilah navigasi bawah.
2. Pengguna dapat melihat daftar sentra pertanian aktif:
   - *Urban Farming Kelurahan Bubakan* (Pusat Percontohan Pangan).
   - *Urban Farming RW 01* (Budidaya Sayuran Pekarangan Mandiri).
   - *Taman TOGA RW 01* (Sentra Tanaman Obat Keluarga Berdampingan).
   - *Taman TOGA RW 02* & *Taman TOGA RW 03*.
3. Setiap kartu kebun menampilkan foto gerbang/lahan asli dan daftar komoditas yang ditanam.
4. Ketuk tombol **"Petunjuk Arah / Navigasi"** untuk langsung membuka aplikasi Google Maps dan mendapatkan rute perjalanan menuju titik lokasi kebun.

---

## BAB IV: PANDUAN PENGELOLA (ADMINISTRATOR & KADER KELURAHAN)

<div align="center">
  <img src="../../PPT/Fitur%20Manajemen%20Admin.jpg" alt="Panel Manajemen Inventaris Admin" width="95%" />
  <p><em>Gambar 4.1: Dasbor Kelola Tanaman, Kelola Lahan, dan Generator Kode QR</em></p>
</div>

### 4.1 Akses Masuk Menu Manajemen (Login Admin)
1. Buka aplikasi, ketuk tab menu **Manajemen** di pojok kanan bawah.
2. Masukkan alamat surel dan kata sandi pengelola resmi:
   - **Email:** `admin@bubakan.id` (atau surel pengelola yang terdaftar).
   - **Password:** Masukkan kata sandi akun admin.
3. Ketuk tombol **Masuk (Login)**. Sistem akan memverifikasi kredensial melalui Google Firebase Auth.

### 4.2 Dasbor Inventaris Lingkungan
Setelah berhasil masuk, pengelola disajikan ringkasan inventaris:
- Kotak statistik: Total tanaman terverifikasi dan total lahan aktif.
- Menu utama: **"Buka Kelola Tanaman"** dan **"Buka Kelola Lahan"**.
- Tombol **Keluar (Logout)** di bagian kanan atas layar.

### 4.3 Mengelola Data Tanaman (Tambah, Edit, Hapus)
1. Ketuk **"Buka Kelola Tanaman"**.
2. **Menambah Tanaman Baru:**
   - Ketuk tombol hijau **+ Tambah** di bagian atas.
   - Isi formulir: Nama Tanaman, Nama Latin, Nama Mandarin, Pinyin, Khasiat, dan Fakta Unik.
   - Unggah foto tanaman (sistem otomatis mengompresi foto ke format WebP hemat kuota).
   - Ketuk **Simpan Data**.
3. **Mengubah (*Edit*) Tanaman:**
   - Ketuk ikon pensil pada baris tanaman yang ingin diperbarui.
   - Ubah informasi yang diperlukan, lalu ketuk **Perbarui**.
4. **Menghapus (*Delete*) Tanaman:**
   - Pada halaman detail edit, ketuk tombol merah **Hapus Tanaman**.
   - Sistem akan memunculkan dialog pop-up konfirmasi: *"Apakah Anda yakin ingin menghapus tanaman ini?"*.
   - Ketuk **Ya, Hapus** untuk mengonfirmasi.

### 4.4 Mengelola Data Lahan & Koordinat GPS
1. Ketuk **"Buka Kelola Lahan"**.
2. **Memperbarui Titik Koordinat Lahan:**
   - Pilih lahan yang dikelola (misal: *Taman Toga RW 01*).
   - Saat berada di lokasi fisik kebun, pengelola dapat menggunakan tombol **"Deteksi Lokasi GPS Saat Ini"** untuk menyelaraskan koordinat Latitude & Longitude secara presisi otomatis.
3. **Mengatur Hubungan Tanaman per Lahan:**
   - Centang tanaman apa saja yang dibudidayakan di lahan tersebut agar data pada aplikasi warga selalu sinkron dengan kondisi kebun nyata.

### 4.5 Generator Kode QR Resmi Siap Cetak
1. Masuk ke menu **Kelola Tanaman**, lalu pilih salah satu tanaman.
2. Ketuk ikon/tombol **"Kode QR Resmi"**.
3. Muncul jendela pop-up kode QR resolusi tinggi dengan tajuk resmi Kelurahan Bubakan dan nama ilmiah tanaman.
4. Pengelola dapat mengetuk tombol **"Salin URL"** atau menyimpan gambar QR untuk dicetak (*print*) pada stiker label akrilik tahan air dan dipasang pada tiang bedengan kebun.

---

## BAB V: PANDUAN WEBSITE PENDAMPING (WEB FALLBACK)

### 5.1 Akses Website Publik
Bagi pengguna yang tidak membawa smartphone Android atau memindai menggunakan kamera iPhone/peramban biasa:
1. Buka peramban di alamat: **[https://bubakan-green.web.app](https://bubakan-green.web.app)**.
2. Seluruh tampilan katalog 32 tanaman, profil kebun, dan tombol unduh APK dapat diakses langsung tanpa perlu memasang aplikasi apa pun.

### 5.2 Alur Pemindaian Tanpa Aplikasi
Jika warga memindai plang QR di kebun menggunakan aplikasi kamera biasa:
1. Kamera akan membaca tautan: `https://bubakan-green.web.app/?plant=kunyit`.
2. Peramban web secara otomatis membuka animasi **"Peti Harta Karun Terbuka"** dan menampilkan data lengkap tanaman tersebut dalam waktu <1 detik.
3. Di bagian bawah kartu web, tersedia tombol bagi warga untuk mengunduh aplikasi Android versi penuh.

---

## BAB VI: PANDUAN PEMECAHAN MASALAH (TROUBLESHOOTING)

| Gejala Masalah | Penyebab Umum | Langkah Pemecahan |
|---|---|---|
| **Ponsel menolak memasang file APK ("Aplikasi tidak dikenal").** | Proteksi keamanan default Android untuk file di luar Google Play Store. | Buka *Pengaturan > Keamanan / Privasi > Izinkan Instalasi Aplikasi dari Sumber Tidak Dikenal (File Manager)*, lalu coba pasang kembali. |
| **Kamera pemindai QR tampak buram atau tidak mendeteksi.** | Lensa kamera kotor atau jarak pemindaian terlalu dekat/jauh. | Bersihkan lensa kamera ponsel Anda. Posisikan barcode QR tepat di dalam kotak pandu pada jarak 15–30 cm dengan pencahayaan memadai. |
| **Audio pelafalan Mandarin tidak berbunyi saat tombol ditekan.** | Volume media ponsel dalam keadaan hening (*mute*) atau mode getar. | Pastikan volume suara media (*Media Volume*) pada ponsel dinaikkan, bukan hanya volume nada dering (*Ring Volume*). |
| **Titik lokasi di peta tidak akurat atau tidak mengarah.** | Fitur GPS / Layanan Lokasi ponsel belum aktif. | Buka bilah pengaturan atas Android, aktifkan ikon **Lokasi (GPS)**, dan pastikan mode akurasi tinggi aktif. |
| **Gagal login ke menu Admin.** | Surel atau kata sandi yang dimasukkan salah, atau koneksi internet terputus. | Pastikan ponsel terhubung ke internet (WiFi / Paket Data) saat proses login, dan pastikan penulisan huruf besar/kecil kata sandi telah benar. |

---

<div align="center">

### Diterbitkan oleh:
**Tim Pengembang Bubakan Green & KKN GIAT 17 Universitas Negeri Semarang**  
Bekerja sama dengan **Pemerintah Kelurahan Bubakan, Kecamatan Mijen, Kota Semarang**  
*Oktober 2026*

</div>
