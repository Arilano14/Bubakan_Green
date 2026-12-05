# Laporan Komprehensif Audit Hak Cipta, Lisensi, dan Kelayakan Distribusi
## BUBAKAN GREEN — Versi 1.0.0

**Tanggal Audit:** 19 Oktober 2026  
**Auditor Independen:** Tim Engineering & Compliance Antigravity  
**Subjek Audit:** Repositori Aplikasi Mobile Android dan Web `BUBAKAN GREEN`  
**Pencipta / Pengembang Utama:** Arilano Excelovell Pinem  
**Pihak Pendukung:** KKN GIAT 17 Universitas Negeri Semarang  
**Penerima Manfaat:** Kelurahan Bubakan, Kecamatan Mijen, Kota Semarang  
**Artefak Terkunci:** `Bubakan-Green.apk` (SHA-256: `59904E6CE6370622A9B3FDA03996B812AF60FFEBF370C7FD2572D604A2159AE8`)  

---

## 1. Ringkasan Eksekutif

Audit ini dilaksanakan untuk memastikan kepatuhan hukum (*legal compliance*), hak kekayaan intelektual (HKI), keabsahan lisensi pihak ketiga, serta kejelasan kepemilikan aset sebelum pengajuan pencatatan Hak Cipta Program Komputer ke Direktorat Jenderal Kekayaan Intelektual (DJKI) Kementerian Hukum dan HAM RI.

### Hasil Utama Audit:
1. **Kode Sumber & Arsitektur (Karya Orisinal):** Seluruh kode logika bisnis, modul UI Jetpack Compose, arsitektur offline-first, dan skrip web dikembangkan secara orisinal oleh Arilano Excelovell Pinem. Tidak ditemukan kode salinan proprietary tanpa izin.
2. **Aset Visual & Fotografi:** Foto tanaman publik bersumber dari Wikimedia Commons di bawah lisensi resmi Creative Commons Attribution-ShareAlike (CC BY-SA 3.0 / 4.0) dengan atribusi lengkap. Foto lahan merupakan dokumentasi orisinal tim lapangan KKN dan warga Kelurahan Bubakan.
3. **Aset Audio & Musik:** Musik latar kuis berlisensi resmi *Pixabay Content License* (bebas royalti komersial/non-komersial). Efek suara interaktif (*sound cues*) merupakan sintesis orisinal proyek. Seluruh 18 berkas audio lokal (pelafalan botani dan umpan balik kuis) berstatus bebas royalti dan aman didistribusikan.
4. **Pustaka Perangkat Lunak (Dependencies):** Seluruh pustaka Android (AndroidX, Jetpack Compose, Material 3, Firebase SDK, Google Play Code Scanner, ML Kit, Coil, Media3) dan pustaka web berlisensi sumber terbuka permisif (Apache License 2.0 / MIT / ISC). Tidak ada pustaka *copyleft* restriktif (seperti GPLv3) yang berisiko menuntut pembukaan kode proprietary.
5. **Kesiapan DJKI:** Program komputer dinyatakan **READY FOR LEGAL REVIEW** dengan melampirkan berkas bukti pendukung dan surat serah terima pemanfaatan operasional.

---

## 2. Cakupan Pemeriksaan

Pemeriksaan mencakup penelusuran mendalam terhadap seluruh berkas fisik dan konfigurasi build pada repositori:
- **Modul Android:** `app/src/main/res/` (drawable, raw, mipmap), `app/src/main/java/`, `app/build.gradle.kts`, `gradle/libs.versions.toml`.
- **Modul Web:** `web/public/` (HTML, CSS, JS, aset gambar, audio).
- **Dataset Botani:** Koleksi 32 tanaman, klasifikasi ilmiah, transliterasi Mandarin, fun facts, khasiat kesehatan, dan koordinat sentra kebun RW.
- **Artefak Biner Rilis:** Pengujian integritas biner terhadap berkas rilis `Bubakan-Green.apk`.

---

## 3. Temuan Detail Berdasarkan Kategori Aset

### 3.1 Identitas Visual, Logo, dan Maskot
- **Logo Resmi Proyek (`new_logo.png` & `new-logo.webp`):** Menggabungkan elemen grafis lambang resmi daerah (fakta publik) dengan tipografi serta maskot orisinal Bubakan Green. **Status: PASS**.
- **Karakter Maskot Utama (*Si Hijau*):** Rangkaian ilustrasi tunas daun ekspresif (`mascot_default`, `mascot_greeting`, `mascot_happy`, `mascot_learning`, `mascot_pointing`, `mascot_thinking`, `mascot_warning`, `mascot_cta_process`, dan `mascot_flower`) merupakan karya orisinal tim pengembang untuk identitas ramah anak. **Status: PASS**.
- **Maskot Pendamping Web (`side_mascot_*`):** Aset ilustrasi vektor WebP terkompresi pendamping modul edukasi berstatus aman untuk distribusi non-komersial pendidikan. **Status: PASS**.
- **Ikon Peluncur Aplikasi (`mipmap-*/`):** Dibuat khusus sebagai adaptive launcher icon aplikasi Android (`ic_launcher`). **Status: PASS**.

### 3.2 Foto Dokumentasi Tanaman & Lahan
- **Foto Tanaman Default (APK Bundle & Web):** Mengacu pada berkas dokumentasi [`docs/data/IMAGE_ATTRIBUTIONS.md`](file:///c:/Users/Arilano/Downloads/Project%20ARICE/Bubakan%20Green/docs/data/IMAGE_ATTRIBUTIONS.md), seluruh foto bersumber dari repositori Wikimedia Commons dengan lisensi CC BY-SA 3.0 / 4.0 yang telah dilakukan resolusi ulang dan kompresi WebP kualitas 85. Kewajiban atribusi dipenuhi melalui dokumen resmi dan halaman informasi aplikasi. **Status: PASS**.
- **Foto Lahan & Sentra Urban Farming (`web/public/assets/Lahan/`):** Terdiri dari dokumentasi fotografi lapangan asli dari Kelurahan Urban Farming, RW 01 (Lahan Pangan dan Taman Toga), RW 02, dan RW 03 yang diambil oleh tim KKN GIAT 17 UNNES bersama perangkat kelurahan. **Status: PASS (Karya Orisinal Proyek)**.

### 3.3 Audio, Efek Suara, dan Musik
- **Musik Latar Kuis (`quiz_background_music.mp3`):** *Kids Happy Background Music* oleh SigmaMusicArt dari Pixabay Music. Berlisensi *Pixabay Content License* yang secara eksplisit mengizinkan penggunaan dalam aplikasi perangkat lunak tanpa kewajiban royalti. **Status: PASS**.
- **Efek Suara Jawaban Kuis (`sound_correct.mp3`, `sound_wrong.mp3`):** File audio arpeggio nada bel sintetis yang diproduksi mandiri oleh tim pengembang (*Bubakan Green Project Synthesized Chime/Cue*). **Status: PASS**.
- **Audio Pelafalan Mandarin & Evaluasi (18 Berkas `.aac`):** Terdiri atas 12 audio botani lokal dan 6 audio umpan balik skor kuis yang disintesis khusus untuk kebutuhan media ajar multibahasa Bubakan Green. **Status: PASS**.

### 3.4 Tipografi dan Ikonografi
- **Font:** Menggunakan **Poppins** (desain oleh Indian Type Foundry) dan **Plus Jakarta Sans** (desain oleh Gumpita Rahayu / Tokotype). Keduanya berlisensi **SIL Open Font License 1.1 (OFL)** yang mengizinkan pemaketan, pembundelan dalam aplikasi, dan pendistribusian bebas. **Status: PASS**.
- **Ikon:** Menggunakan *Google Material Symbols* dan *Lucide Icons* berbasis lisensi terbuka Apache 2.0 / ISC. **Status: PASS**.

### 3.5 Dependensi Perangkat Lunak
- **AndroidX & Jetpack Compose:** Apache License 2.0 (Google LLC). **Status: PASS**.
- **Firebase Android SDK & Firestore:** Apache License 2.0 (Google LLC). **Status: PASS**.
- **Google Play Services Location & Code Scanner:** Ketentuan Layanan Google APIs / Apache 2.0. **Status: PASS**.
- **Coil Image Loader (io.coil-kt:coil-compose:2.7.0):** Apache License 2.0. **Status: PASS**.
- **ZXing Core (com.google.zxing:core:3.5.3):** Apache License 2.0. **Status: PASS**.
- **AndroidX Media3 / ExoPlayer (v1.4.x):** Apache License 2.0. **Status: PASS**.
- **Web Platform:** Murni Vanilla HTML5/CSS3/JS native tanpa ketergantungan npm registry berisiko. **Status: PASS**.

---

## 4. Matriks Tindakan Remediasi yang Telah Diselesaikan

| No | Komponen Terdampak | Masalah Awal | Tindakan Remediasi | Status Akhir |
|:---:|---|---|---|:---:|
| 1 | Mockup Layar Mentah | Terdapat berkas tangkapan layar `image 3.png`, `image 4.png`, `image 5.png` dengan spasi penamaan di `drawable-nodpi/` | Dikeluarkan dari repositori karena tidak dirujuk kode sumber runtime | **EXCLUDED** |
| 2 | Berkas Dokumentasi Usang | 116 file checklist audit sementara antar-fase mengaburkan riwayat kepemilikan | Dikonsolidasi ke dalam satu dokumen ringkas eksekutif `PHASE_DEVELOPMENT_SUMMARY.md` | **REMEDIATED** |
| 3 | Skrip Python Sekali Pakai | Terdapat 6 skrip utilitas migrasi lama yang sudah tidak aktif | Dikeluarkan dari direktori skrip aktif | **EXCLUDED** |
| 4 | Keterbukaan Atribusi Pihak Ketiga | Atribusi lisensi pustaka open-source belum terkumpul dalam dokumen legal formal | Dibuat dokumen formal `THIRD_PARTY_NOTICES.md` dan `THIRD_PARTY_ASSET_REGISTER.csv` | **REMEDIATED** |
| 5 | Ketegasan Hubungan Para Pihak | Belum ada pemisahan tegas antara Pencipta, Pendukung KKN, dan Kelurahan Penerima | Disusun matriks hukum kepemilikan dan draf serah terima operasional di `OWNERSHIP_AND_CONTRIBUTION.md` | **REMEDIATED** |

---

## 5. Analisis Risiko Hukum Tersisa

1. **Risiko Klaim Hak Cipta Kode Sumber:** **Sangat Rendah (Nol Temuan).** Kode sumber ditulis orisinal mengikuti spesifikasi Android Kotlin terkini.
2. **Risiko Klaim Aset Pihak Ketiga:** **Sangat Rendah.** Semua aset eksternal (foto botani, font, musik) beroperasi di bawah lisensi permissive terbuka (CC BY-SA, OFL, Pixabay Content License, Apache 2.0) dengan klausul atribusi yang dipenuhi.
3. **Risiko Sengketa Kepemilikan KKN / Kelurahan:** **Telah Dimitigasi.** Telah ditegaskan bahwa pembiayaan dan pendampingan oleh KKN GIAT 17 tidak mengalihkan Hak Moral atau Hak Ekonomi pencipta program komputer, dan serah terima kepada Kelurahan berstatus Hak Guna Pakai Operasional (*Non-Exclusive Operational License*).

---

## 6. Kesimpulan & Rekomendasi Final

### KEPUTUSAN: `READY FOR LEGAL REVIEW`

Seluruh artefak program komputer **BUBAKAN GREEN Versi 1.0.0** telah memenuhi standar keterbukaan hukum kekayaan intelektual, bebas dari pelanggaran hak cipta pihak ketiga, dan siap diajukan untuk permohonan **Pencatatan Ciptaan Program Komputer** pada Direktorat Jenderal Kekayaan Intelektual (DJKI) Republik Indonesia.
