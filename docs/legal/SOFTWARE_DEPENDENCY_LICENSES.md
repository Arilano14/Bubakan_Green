# Audit Lisensi Dependensi Perangkat Lunak
## BUBAKAN GREEN — Versi 1.0.0

Dokumen ini memuat audit menyeluruh terhadap seluruh pustaka perangkat lunak (*software libraries/dependencies*) baik langsung (*direct*) maupun tidak langsung (*transitive*) yang digunakan dalam kompilasi `Bubakan-Green.apk` dan modul website pendukung `bubakan-green.web.app`.

---

## 1. Dependensi Modul Android (`app/build.gradle.kts`)

| No | Nama Artefak & Group | Versi Terkunci | Penerbit / Repositori Resmi | Lisensi Perangkat Lunak | Kewajiban Atribusi / Klausul Distribusi | Status Lisensi |
|:---:|---|---|---|---|---|:---:|
| 1 | `androidx.core:core-ktx` | `1.15.0` | Google LLC / Maven Central | **Apache License 2.0** | Sertakan teks lisensi & hak cipta Google LLC pada NOTICE | **PASS** |
| 2 | `androidx.lifecycle:lifecycle-runtime-ktx` | `2.8.7` | Google LLC / Maven Central | **Apache License 2.0** | Sertakan teks lisensi & hak cipta Google LLC pada NOTICE | **PASS** |
| 3 | `androidx.lifecycle:lifecycle-viewmodel-compose` | `2.8.7` | Google LLC / Maven Central | **Apache License 2.0** | Sertakan teks lisensi & hak cipta Google LLC pada NOTICE | **PASS** |
| 4 | `androidx.activity:activity-compose` | `1.9.3` | Google LLC / Maven Central | **Apache License 2.0** | Sertakan teks lisensi & hak cipta Google LLC pada NOTICE | **PASS** |
| 5 | `androidx.navigation:navigation-compose` | `2.8.5` | Google LLC / Maven Central | **Apache License 2.0** | Sertakan teks lisensi & hak cipta Google LLC pada NOTICE | **PASS** |
| 6 | `androidx.compose:compose-bom` | `2024.12.01` | Google LLC / Maven Central | **Apache License 2.0** | Sertakan teks lisensi & hak cipta Google LLC pada NOTICE | **PASS** |
| 7 | `androidx.compose.ui:ui` | `1.7.6` | Google LLC / Maven Central | **Apache License 2.0** | Sertakan teks lisensi & hak cipta Google LLC pada NOTICE | **PASS** |
| 8 | `androidx.compose.ui:ui-graphics` | `1.7.6` | Google LLC / Maven Central | **Apache License 2.0** | Sertakan teks lisensi & hak cipta Google LLC pada NOTICE | **PASS** |
| 9 | `androidx.compose.ui:ui-tooling-preview` | `1.7.6` | Google LLC / Maven Central | **Apache License 2.0** | Sertakan teks lisensi & hak cipta Google LLC pada NOTICE | **PASS** |
| 10 | `androidx.compose.material3:material3` | `1.3.1` | Google LLC / Maven Central | **Apache License 2.0** | Sertakan teks lisensi & hak cipta Google LLC pada NOTICE | **PASS** |
| 11 | `androidx.compose.material:material-icons-extended` | `1.7.6` | Google LLC / Maven Central | **Apache License 2.0** | Sertakan teks lisensi & hak cipta Google LLC pada NOTICE | **PASS** |
| 12 | `io.coil-kt:coil-compose` | `2.7.0` | Coil Contributors / GitHub | **Apache License 2.0** | Sertakan teks lisensi Coil pada NOTICE dokumentasi | **PASS** |
| 13 | `com.google.firebase:firebase-bom` | `33.9.0` | Google LLC / Google Maven | **Apache License 2.0** | Ketentuan Layanan Google Firebase | **PASS** |
| 14 | `com.google.firebase:firebase-firestore` | *Managed (BOM)* | Google LLC / Google Maven | **Apache License 2.0** | Ketentuan Layanan Google Cloud Firestore | **PASS** |
| 15 | `com.google.firebase:firebase-auth` | *Managed (BOM)* | Google LLC / Google Maven | **Apache License 2.0** | Ketentuan Layanan Google Identity | **PASS** |
| 16 | `com.google.android.gms:play-services-location` | `21.3.0` | Google LLC / Google Maven | **Google Play Services Terms** | Memerlukan izin lokasi runtime Android | **PASS** |
| 17 | `com.google.android.gms:play-services-code-scanner` | `16.1.0` | Google LLC / Google Maven | **Google Play Services Terms** | Zero camera permission, pemindaian via Google Play | **PASS** |
| 18 | `com.google.zxing:core` | `3.5.3` | Sean Owen, ZXing Authors | **Apache License 2.0** | Sertakan hak cipta ZXing Authors pada NOTICE | **PASS** |
| 19 | `androidx.media3:media3-exoplayer` | `1.4.1` (transitive) | Google LLC / Maven Central | **Apache License 2.0** | Pemutar audio native format AAC & MP3 | **PASS** |

---

## 2. Dependensi Pengujian (*Testing Dependencies*)
*Hanya digunakan saat kompilasi pengujian di lingkungan lokal pengembang, tidak dipaketkan ke dalam berkas biner rilis:*
- `junit:junit:4.13.2` — Eclipse Public License 1.0 / Common Public License.
- `com.google.truth:truth:1.4.4` — Apache License 2.0.
- `org.jetbrains.kotlinx:kotlinx-coroutines-test:1.9.0` — Apache License 2.0.

---

## 3. Komponen Perangkat Lunak Modul Website (`web/public/`)

Modul website didesain dengan prinsip **Minimalis & Zero External Bloat**:
- **Framework:** Murni Semantic HTML5, Vanilla CSS3 modern, dan Vanilla JavaScript (ES6+).
- **Eksternal Dependency:**
  - Font CDN: Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`) untuk Poppins & Plus Jakarta Sans (SIL OFL 1.1).
  - SDK Firestore REST: Menggunakan native browser `fetch()` API langsung ke endpoint Google Firestore REST API v1 tanpa memuat runtime Firebase npm bundle berukuran besar.
  - Distribusi Berkas: Skrip `apk-config.js` murni native tanpa library eksternal.

---

## 4. Evaluasi Kompatibilitas Lisensi

Seluruh pustaka yang digunakan dalam build rilis `Bubakan-Green.apk` beroperasi di bawah:
1. **Apache License 2.0:** Lisensi sumber terbuka permisif yang secara tegas mengizinkan penggunaan komersial, non-komersial, modifikasi, dan distribusi biner tertutup tanpa mewajibkan pembukaan kode sumber ciptaan utama (*non-viral license*).
2. **Google APIs / Play Services Terms:** Mengizinkan distribusi aplikasi di platform Android selama mematuhi panduan privasi dan kebijakan pengembang Google.
3. **SIL Open Font License 1.1:** Mengizinkan font dibundel dan didistribusikan bersama program komputer secara bebas selama font tidak dijual secara tersendiri.

**Kesimpulan:** Tidak ditemukan adanya potensi pelanggaran lisensi, tidak ada konflik lisensi, dan seluruh kewajiban pemberitahuan pihak ketiga telah dimuat dalam berkas `THIRD_PARTY_NOTICES.md`.
