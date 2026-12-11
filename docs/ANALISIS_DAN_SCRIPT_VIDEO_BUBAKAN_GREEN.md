# Analisis Motion Design & Naskah Script Video Iklan Aplikasi **Bubakan Green**

**Status Dokumen:** Menunggu Review & ACC *(Belum Masuk Tahap Produksi/Render Video)*  
**Format Target Video:** Vertikal `9:16` (`1080×1920`), `60 fps`, Durasi Tepat **`60 detik`**  
**Target Audiens:** Pemerintah Kelurahan Bubakan (Kec. Mijen, Semarang), Pengelola Kebun/Kader PKK RW 01–03, Mitra, & Masyarakat Umum  
**Arahan Gaya:** Commercial App Ad (*Duolingo SaaS Animation* × *Apple Launch Film*)  
**Arahan Audio:** **SFX-Only (Tanpa Backsound/Musik Latar)** — murni efek suara interaksi + audio Mandarin & kuis asli aplikasi

---

## Bagian 1 — Analisis Video Referensi (`youtu.be/pIBtfAdmkJc`) & Gaya Iklan Duolingo

### 1.1 Bedah Teknik Animasi pada Video Referensi Utama
**Referensi Utama:** [`I Designed a SaaS Animation for Duolingo in After Effects`](https://youtu.be/pIBtfAdmkJc) oleh *Siam Roniee* (22 detik)  
**Referensi Pendukung:** *Duolingo Logo Animation* (`mAqsLMYLm0I`), *Duolingo Apple-Style Launch Film in Code* (`Pitppo2IzE4`), dan *SaaS 3D UI Explainer* (`kaGP7tuTmeE`)

Berdasarkan observasi frame demi frame terhadap keempat video referensi tersebut, berikut **5 pilar utama** yang membuat animasi mereka terasa hidup seperti iklan komersial mahal—bukan presentasi PowerPoint:

| Pilar Motion Design | Yang Terjadi di Video Referensi (`pIBtfAdmkJc` & Duolingo Ads) | Mengapa Terasa Hidup & Profesional |
| :--- | :--- | :--- |
| **1. UI Hidup (*Rebuilt Live UI*), Bukan Screenshot Statis** | Pada adegan *League* (`pIBtfAdmkJc`) dan kuis *Translate this sentence* (`Pitppo2IzE4`), **tidak ada screenshot PNG diam yang sekadar digeser**. Setiap elemen UI dibuat ulang sebagai komponen hidup: deretan 7 perisai liga menggeser horizontal dengan *motion blur*, lencana tengah membesar ke depan, skor `872` berputar naik (*rolling counter*), dan kepingan kata (`Hello,`, `how`, `are`, `you`) terbang satu per satu dari slot bank kata menuju baris jawaban lalu menekan tombol 3D `CHECK`. | Penonton merasakan *pengalaman memakai aplikasinya langsung* dalam 2 detik, bukan sekadar melihat poster tangkapan layar. |
| **2. Maskot Bekerja Sebagai Aktor (*Rigged Character*), Bukan Stiker PNG** | Di `pIBtfAdmkJc`, Duo meluncur masuk dan **secara fisik memotong/menutupi teks** *"We didn't for..."* dengan sayap terbuka, pupil mata melirik penonton, lalu berubah ekspresi seketika (alis menukik, mata menyipit, memegang properti) pada punchline *"or else."* Di `mAqsLMYLm0I`, ikon aplikasi ditekan kursor lalu **berubah bentuk (*morph*)** menjadi tubuh penuh maskot yang melompat. | Bagian tubuh maskot bergerak independen (mata berkedip, lirikan mengikuti arah UI, tangan melambai/menunjuk, gerak susulan / *follow-through*), sehingga terasa bernyawa. |
| **3. Ruang 3D & Kamera Sinematik (*Macro Zoom & Depth*)** | Di `pIBtfAdmkJc` dan `kaGP7tuTmeE`, kartu-kartu UI tidak selalu terkurung di dalam bingkai HP yang sama. Kartu melayang dalam **perspektif 3D** (*tilt X/Y*, kedalaman sumbu Z, *depth-of-field*), dan kamera melakukan **macro zoom 200%** langsung ke satu komponen penting (misalnya satu baris leaderboard atau satu tombol aksi). | Menghancurkan kesan "slide kotak yang rata". Layar terasa punya ruang fisik, bobot, dan fokus mata yang terarah. |
| **4. Tipografi Menyatu dengan Adegan (Bukan Header Slide)** | Di pembuka `pIBtfAdmkJc`, angka raksasa `"2020"` hadir samar di lapisan belakang (*background depth*), kata *"Spanish"* diwarnai aksen bendera, dan teks bisa didorong/dinterupsi karakter. Tidak ada pola *"Judul 2 baris di atas + Gambar di tengah + Pill di bawah"*. | Mata penonton terus bergerak mengikuti cerita visual, tidak merasa sedang membaca halaman presentasi. |
| **5. Transisi *Match-Cut* & *Shape Morph* + SFX Presisi** | Perpindahan adegan terjadi karena **aksi di dalam layar**: tombol yang diklik melebar jadi layar baru, ikon aplikasi berubah jadi karakter, kolom input berubah jadi kartu fitur—masing-masing ditemani *sound effect* tajam (*click*, *pop*, *whoosh*, *ding*) tanpa musik latar yang berisik. | Ritme terasa cepat, padat, dan memuaskan (*tactile*), tanpa jeda kosong yang membosankan. |

---

### 1.2 Evaluasi Jujur: Mengapa Video Sebelumnya Masih Terasa Seperti PPT?

| Aspek | Kondisi di Video Sebelumnya (Masih Seperti PPT) | Solusi Total pada Versi Baru (Animasi Asli) |
| :--- | :--- | :--- |
| **Mockup HP & Web** | Menempelkan gambar PNG jadi (`mockup-app-*.png`) lalu hanya melakukan *slide-in* / *scale*. Isi di dalam layar HP tidak bergerak sama sekali. | **Membangun ulang komponen UI Bubakan Green secara hidup (*live animated UI*)**: tombol 3D amblas saat diklik, tab bergeser, peta RW miring 3D dengan pin berjatuhan, garis rute GPS tergambar, *search bar* mengetik `"Jahe"` per huruf, dan kartu membalik 3D jadi kuis. |
| **Maskot Semi** | Menempelkan gambar PNG diam (`semi_*.png`) lalu hanya memantulkan kotak gambarnya naik-turun. Wajah dan tangan Semi kaku. | **Rigging Vektor SVG Semi (`SemiRig`)** yang **100% mempertahankan desain lineless final Semi** (tanpa garis tepi, tanpa detail berlebih), namun setiap bagian bergerak independen: mata berkedip & melirik objek UI, alis & mulut berekspresi, tangan melambai/menunjuk, tunas spiral memantul (*secondary motion*), dan syal berkibar. |
| **Struktur Adegan** | 9 adegan mengulang template sama: *Judul di atas + Mockup HP di tengah + Pill di bawah*, lalu *wipe* ke slide berikutnya. | **7 Babak Kontinu berbasis kamera & *match-cut***: pembuka tipografi yang diterobos Semi, *app icon morph*, *macro zoom* ke tombol/audio Mandarin, *3D tilted map*, *3D card flip* ke kuis, dan *3D floating card rail* untuk Admin & Mode Offline. |
| **Pengisi Suara / Audio** | Hanya SFX generik di luar aksi UI. | **SFX-only terikat 1:1 dengan gerak fisik** (klik kursor, tombol 3D tertekan, *shutter* QR, ketikan keyboard, pin jatuh, kertas QR tercetak, sakelar offline) + **suara asli aplikasi** (`audio_plant_cabai.aac`, `audio_plant_jahe.aac`, `sound_correct.mp3`). **Tanpa backsound.** |

---

## Bagian 2 — Spesifikasi Sistem Animasi yang Akan Dibangun (Setelah ACC)

1. **Rigging Vektor Hidup Maskot Semi (`SemiRig`)**
   - Tetap setia 100% pada siluet, warna hijau lembut, bunga kuning 5 kelopak, syal kuning, pipi merona, dan gaya **lineless bersih** milik Semi final.
   - **Bagian yang dianimasikan terpisah:**
     - **Mata & Kelopak:** kedipan natural berkala + **pupil melirik (*eye-tracking*)** ke arah tombol, label QR, pilihan kuis, dan penonton.
     - **Alis & Mulut:** transisi mulus antar ekspresi (*ceria*, *penasaran*, *berpikir*, *kaget saat sinyal hilang*, *tertawa lepas saat skor 100*).
     - **Tunas Spiral Atas & Bunga:** *secondary spring follow-through* (ikut bergoyang 3–4 frame setelah kepala berhenti).
     - **Tangan Kiri & Kanan:** melambai, mendorong teks, menunjuk kartu QR, serta mengangkat kedua tangan saat selebrasi.
     - **Syal & Kaki:** ekor syal berkibar lembut; kaki menendang kecil saat melompat dan memipih (*squash*) saat mendarat.

2. **6 Modul UI Hidup (*Rebuilt Live UI* — Bukan Screenshot Statis)**
   - **Live App Icon → Beranda:** ikon ditekan kursor → *morph* jadi header hijau Beranda → angka `6 / 3 / 3` berhitung → tombol `Pindai Label QR` amblas secara 3D.
   - **Live QR Camera Viewfinder → Shared-Element Morph Detail Cabai:** bidikan kamera bergerak mengunci label QR fisik di kebun → *flash shutter* → mengembang mulus menjadi halaman profil **Cabai (*Capsicum annuum*)** + pemutar pelafalan Mandarin **`辣椒 · Làjiāo`** dengan 7 bar gelombang suara aktif.
   - **Live Jelajah Kebun & Peta 3D Bubakan:** pill tab bergeser dari `Daftar Kebun` ke `Peta Sebaran` → peta miring 3D dengan **6 pin kebun nyata** (3 Urban Farming: Kelurahan, RW 1, RW 3; 3 Taman Toga: RW 1, RW 2, RW 3) jatuh memantul → *bottom sheet* foto asli RW 3 naik → garis rute Google Maps tergambar otomatis.
   - **Live Search Typing → 3D Flip Kuis Interaktif:** kolom pencarian mengetik `J-a-h-e` → daftar tanaman terfilter menyisakan **Jahe (`生姜 Shēngjiāng`)** → kartu membalik 3D menjadi kuis dengan tombol 3D Duolingo-style, progress bar terisi, panel benar meluncur naik, dan selebrasi **Skor 100**.
   - **3D Floating UI Card Rail (Admin & Offline):** kartu Admin mencetak label QR secara visual keluar dari slot, lalu kartu berikutnya meluncur ke depan memutus ikon sinyal Wi-Fi namun daftar tanaman tetap dapat digulir mulus.

3. **Kebijakan Konten Klien (Bersih dari Informasi Tidak Perlu)**
   - **Dilarang tampil:** nomor versi (`v1.0.0`), *Android Native*, *94/94 Unit Tests*, *Kompresi WebP*, *GeoJSON*, ukuran APK (`34.3 MB`), nama font/hex warna, atau nomor slide (`01/07`).
   - **Yang ditonjolkan:** manfaat nyata bagi warga, kader PKK/kelurahan, dan pelajar di Kelurahan Bubakan, dengan data terverifikasi (`6 Kebun Warga`: `3 Urban Farming`, `3 Taman Toga`, `32 Tanaman Warga`, pelafalan Mandarin, kuis interaktif, cetak QR mandiri, gratis & siap tanpa sinyal).

---

## Bagian 3 — Naskah & Storyboard Lengkap 60 Detik (`9:16`, `60 fps`, SFX-Only)

```mermaid
flowchart LR
    B1["0:00–0:07<br/>Semi Terobos Teks<br/>& Icon Morph"] --> B2["0:07–0:16<br/>Live Beranda<br/>& Scan QR Kebun"]
    B2 --> B3["0:16–0:26<br/>Morph Detail Cabai<br/>& Audio Mandarin"]
    B3 --> B4["0:26–0:36<br/>Live Tab Peta 3D<br/>& Rute 6 Kebun"]
    B4 --> B5["0:36–0:46<br/>Ketik 'Jahe' &<br/>Kuis Skor 100"]
    B5 --> B6["0:46–0:53<br/>3D Cards: Admin QR<br/>& Mode Offline"]
    B6 --> B7["0:53–1:00<br/>Flash CTA &<br/>QR Finale"]
```

---

### Babak 1 — Pembuka Kinetik: Semi "Menerobos" Teks & *App Icon Morph* (`0:00 – 0:07` · 7 dtk)
*Terinspirasi langsung dari pembuka `pIBtfAdmkJc` (teks diganggu karakter) + `mAqsLMYLm0I` (ikon diklik → morph maskot).*

- **Teks di Layar:**
  - `0:00.2 – 0:02.4`: Latar putih studio (`#F8FCF6`), angka raksasa tipis samar **`6`** dan **`32`** bergerak pelan di kedalaman belakang. Teks kinetik muncul: **"Kebun warga makin hijau..."** → **"tapi belum banyak yang ken..."** *(terpotong!)*
  - `0:03.8 – 0:06.8`: **"Bubakan Green"** + subteks singkat **"Satu Aplikasi untuk Semua Kebun."**
- **Animasi UI & Kamera:**
  - Kursor panah meluncur mengklik **ikon aplikasi Bubakan Green** yang muncul di tengah. Saat ditekan, ikon memipih (*squash*) lalu **meledak *morph*** menjadi kanvas hijau segar penuh layar (`#4CA63A`).
  - Pita garis hijau-kuning tipis menari di bawah Semi lalu membentuk tulisan **`Bubakan Green`** secara lincah.
- **Animasi Rigging Semi:**
  - Pada detik `0:02.2`, **Semi Rig** menyembul cepat dari tepi kanan layar, mata melirik ke kata *"ken..."* lalu berkedip ke penonton, dan tangannya **mendorong teks tersebut keluar layar**!
  - Setelah ikon aplikasi *morph* di detik `0:03.6`, Semi melompat keluar dari dalam ikon (*squash → stretch → apex → land*), tunas spiral memantul 3 frame menyusul, syal berkibar, tangan kanan melambai ramah!
- **Transisi ke Babak 2 (*Match-Cut*):** Kamera *zoom-out* mulus sehingga kanvas hijau di belakang Semi **langsung menyatu menjadi header hijau layar Beranda aplikasi**.
- **Cue SFX (Tanpa Backsound):**
  - `0:00.3` *soft kinetic thump* (teks muncul) · `0:02.2` *whoosh + playful pop* (Semi menerobos layar) · `0:03.2` *mouse-click* (klik ikon app) · `0:03.4` *bright pop + spring whoosh* (icon morph & Semi melompat).

---

### Babak 2 — Live Beranda & Transisi ke Pemindai QR Kebun (`0:07 – 0:16` · 9 dtk)
*UI Beranda asli dibangun hidup di dalam frame 3D halus (bukan PNG diam), lalu masuk ke pengalaman phygital QR.*

- **Teks di Layar:**
  - Di dalam UI Beranda hidup: *"Hai, teman Bubakan!"*, tombol **`Mulai Jelajah`**, tombol **`Pindai Label QR`**, kartu angka **`6 Total Kebun` · `3 Urban Farm` · `3 Taman Toga`**.
  - Saat masuk kamera QR: overlay minimal **"Arahkan ke Label QR Kebun"** → setelah terkunci: **"Cabai Ditemukan ✓"**.
- **Animasi UI & Kamera:**
  - Layar Beranda miring tipis dalam **ruang 3D** (*slight camera drift*). Di dalam layar, ketiga angka rekapitulasi (`6`, `3`, `3`) **pop dan berhitung cepat** satu per satu.
  - Kamera melakukan **macro zoom** mendekati tombol **`Pindai Label QR`**. Kursor menekan tombol -> **tombol benar-benar amblas ke bawah** (bayangan bawah mengecil, warna menyala).
  - Ikon kotak QR di dalam tombol **membesar mengisi seluruh layar**, berubah menjadi **jendela kamera bidik (*live camera viewfinder*)** yang melayang mengarah ke papan kayu QR fisik tanaman Cabai di tengah kebun hijau.
  - Empat sudut fokus laser mengecil mengunci kode QR dengan garis pindai bercahaya, lalu berkedip *shutter flash* putih singkat!
- **Animasi Rigging Semi:**
  - Di dalam header Beranda, Semi berdiri hidup (berkedip + melambai ringan).
  - Saat mode kamera QR aktif, Semi menyembul kecil di pojok kiri bawah dengan ekspresi **penasaran** (mata melebar melirik tepat ke arah QR di tengah layar!).
- **Transisi ke Babak 3 (*Shared-Element Morph*):** Kotak QR yang baru saja terkunci **tidak menghilang**, melainkan langsung **mengembang menjadi kartu penuh halaman Detail Tanaman Cabai**.
- **Cue SFX:**
  - `0:07.8` 3× *soft pop* cepat (angka 6, 3, 3) · `0:10.4` *tactile button click* (tekan Pindai QR) · `0:10.7` *whoosh* (masuk viewfinder) · `0:14.2` *camera shutter* + `0:14.4` *QR lock chime*.

---

### Babak 3 — *Shared-Element Morph* Profil Cabai & Audio Pelafalan Mandarin (`0:16 – 0:26` · 10 dtk)
*Terinspirasi `pIBtfAdmkJc` macro full-canvas UI + fokus pengalaman multimedia unik Bubakan Green.*

- **Teks di Layar:**
  - Di dalam UI Detail Tanaman hidup: Foto asli **Cabai**, judul **`Cabai`**, *`Capsicum annuum`*, chip ringkas **`Sayuran Pangan`** · **`Kaya Vitamin C`** · **`Mudah Dirawat`**.
  - Kartu Mandarin besar (*macro focus*): **`辣椒`** · **`Làjiāo`** · sublabel **"Dengar Pelafalan Mandarin"**.
- **Animasi UI & Kamera:**
  - Halaman Detail Cabai terbuka mulus dari *morph* QR; foto Cabai membesar pelan, 3 chip khasiat bergeser masuk berurutan.
  - Halaman **scroll ke bawah secara halus** (benar-benar menggulir isi UI!), lalu kamera **macro zoom** ke kartu audio Mandarin **`辣椒 · Làjiāo`**.
  - Kursor menekan tombol speaker teal -> lingkaran gelombang suara (*concentric ripple*) memancar keluar sementara **7 bar equalizer menari presisi mengikuti suara asli Mandarin**!
- **Animasi Rigging Semi:**
  - Semi muncul di sisi kartu Mandarin, sedikit memiringkan kepala saat mendengarkan, mata melirik ke bar gelombang suara, lalu saat audio berbunyi mulut Semi membuka ceria dan kepalanya mengangguk kecil mengikuti ritme kata *"Làjiāo"*.
- **Transisi ke Babak 4 (*3D Camera Swing*):** Kartu Detail Cabai meluncur mundur ke sudut 3D dan berputar halus membuka layar **Jelajah Kebun**.
- **Cue SFX & Audio Asli:**
  - `0:16.2` *page-turn / card expand* · `0:18.4` 3× *micro-pop* (chip khasiat) · `0:20.6` *mouse-click* (tombol speaker) · **`0:20.8` Audio Asli Aplikasi: `audio_plant_cabai.aac` ("Làjiāo")** · `0:23.8` *soft ding*.

---

### Babak 4 — Live Tab Switch ke Peta 3D Kelurahan Bubakan & Rute Google Maps (`0:26 – 0:36` · 10 dtk)
*Mengubah fitur 6 kebun menjadi animasi peta & navigasi interaktif yang memukau klien kelurahan.*

- **Teks di Layar:**
  - Tab atas UI hidup: **`Daftar Kebun`** ⇄ **`Peta Sebaran`**
  - Label ringkas saat pin jatuh: **`3 Urban Farming`** (hijau) · **`3 Taman Toga`** (kuning emas)
  - *Bottom sheet* saat pin diklik: foto kebun asli **`Taman Toga RW 3`** + tombol **`Buka Rute Google Maps`** → **`Rute Terbuka ✓`**
- **Animasi UI & Kamera:**
  - Di layar Jelajah Kebun hidup, kursor mengklik tab **`Peta Sebaran`** -> indikator pil hijau **bergeser mulus** dari kiri ke kanan.
  - Daftar kebun bergulir keluar digantikan **peta vektor bergaya modern Kelurahan Bubakan** yang miring dalam **perspektif 3D** (*tilted camera*).
  - **6 pin lokasi nyata** (Urban Farming Kelurahan, RW 1, RW 3 + Taman Toga RW 1, RW 2, RW 3) jatuh satu per satu dari atas dengan efek pantulan & cincin gelombang di tanah!
  - Kursor mengetuk pin **`Taman Toga RW 3`** -> kamera *zoom* halus ke titik RW 3 -> *bottom sheet* meluncur naik menampilkan foto kebun asli RW 3 -> tombol **`Buka Rute Google Maps`** ditekan -> **garis rute putus-putus hijau tergambar hidup** menyusuri jalur peta menuju pin!
- **Animasi Rigging Semi:**
  - Semi (atau didampingi ikon kecil *Green Robo* di sudut peta) mengintip dari atas *bottom sheet*, menunjuk ke arah jalur rute yang sedang tergambar sambil berkedip puas.
- **Transisi ke Babak 5 (*Match-Cut Morph*):** Tombol/bar rute di bagian bawah **meluncur ke atas dan berubah bentuk (*morph*) menjadi Search Bar Katalog Tanaman**.
- **Cue SFX:**
  - `0:26.8` *UI switch tap* (geser tab Peta) · `0:27.8–0:29.2` 6× *staggered soft pop* (6 pin kebun jatuh) · `0:30.8` *click + sheet whoosh* (klik pin RW 3) · `0:33.0` *click + rising chime* (garis rute Google Maps tergambar).

---

### Babak 5 — Live Search Typing `"Jahe"` → *3D Card Flip* ke Kuis & Skor 100 (`0:36 – 0:46` · 10 dtk)
*Terinspirasi langsung dari `Pitppo2IzE4` (interaksi kuis hidup di kode) + ledakan selebrasi khas Duolingo.*

- **Teks di Layar:**
  - Search Bar hidup mengetik: **`Jahe|`** → kartu terfilter: **`Jahe`** (*Zingiber officinale* · **`生姜`**)
  - Layar Kuis hidup: *"Bagian Jahe untuk minuman hangat?"*
    - `A` Bunga kuning · **`B` Rimpang** · `C` Biji kering
  - Selebrasi: **`SKOR SEMPURNA`** · **`100`** · **`Luar Biasa!`**
- **Animasi UI & Kamera:**
  - Di dalam **Perpustakaan Botani Live**, kursor ketik berkedip lalu huruf **`J` → `a` → `h` → `e`** muncul satu per satu. Kartu Cabai, Kangkung, dan Sereh langsung **mengecil & tersaring keluar**, menyisakan kartu **Jahe** yang meluncur ke tengah!
  - Kartu Jahe melakukan **3D Card Flip (`rotateY 180deg`)** dan langsung berubah menjadi **Layar Kuis Interaktif Live** (tanpa memutus adegan!).
  - Progress bar hijau di atas layar siap di `2/3`. Kursor bergerak ke tombol 3D **Opsi B (Rimpang)** -> tombol **amblas secara fisik** (bibir bawah 3D menipis) -> berubah hijau terang bercentang `✓` -> progress bar meluncur penuh ke `3/3`!
  - Panel hijau *"Tepat! Rimpang kaya gingerol ✓"* meluncur naik dari tepi bawah, lalu meledak lewat *radial burst* hijau cerah menjadi kartu **Skor Sempurna `100`** (*rolling counter* `0 → 100`) lengkap dengan *botanical leaf confetti* & sinar halus berputar!
- **Animasi Rigging Semi:**
  - Saat pertanyaan kuis muncul, **Semi Rig** berada di sudut atas dengan pose **berpikir** (alis satu terangkat, mata melirik ke opsi A → B → C!).
  - Begitu Opsi B benar, wajah Semi langsung berubah jadi **mata bulan sabit bahagia `^ ^`**, mulut tertawa lebar, lalu pada layar **Skor 100** Semi melompat tinggi dengan kedua tangan terangkat gembira dan tunas memantul lincah!
- **Transisi ke Babak 6 (*Whip Zoom-Out*):** Kartu Skor `100` berputar mundur ke ruang 3D dan masuk ke barisan **3D Floating Cards**.
- **Cue SFX & Audio Asli:**
  - `0:36.6–0:37.2` 4× *soft keyboard tap* (`J-a-h-e`) · **`0:37.6` Audio Asli (opsional singkat): `audio_plant_jahe.aac`** atau *card flip whoosh* · `0:40.4` *tactile 3D button click* (Opsi B) · **`0:40.6` Audio Asli Aplikasi: `sound_correct.mp3`** · `0:42.4` *confetti pop + triumph chord*.

---

### Babak 6 — *3D Floating Cards*: Kelola Mandiri & Tetap Jalan Tanpa Sinyal (`0:46 – 0:53` · 7 dtk)
*Terinspirasi langsung dari `kaGP7tuTmeE` (kartu UI melayang dalam kedalaman 3D sumbu Z) — memadukan fitur Admin Kelurahan + Akses Web/Offline tanpa terasa seperti 2 slide terpisah.*

- **Teks di Layar:**
  - Kartu 3D Pertama (Admin Kelurahan): **`Kelola Mandiri`** · tombol **`Cetak Label QR`** → label tercetak **`CABAI · 辣椒`**
  - Kartu 3D Kedua (Web & Offline): **`Tanpa Sinyal? Tetap Jalan!`** · status **`Mode Offline Aktif ✓`** · **`Gratis · Tanpa Iklan`** · **`bubakan-green.web.app`**
- **Animasi UI & Kamera:**
  - Kamera meluncur menyusuri **koridor 3D kartu UI mengambang** (*perspective + rotateY + depth blur*):
    - **Kartu 1 (Manajemen Kader/Kelurahan)** meluncur ke fokus depan: tombol **`Cetak Label QR`** diklik -> **selembar label QR resmi fisik meluncur keluar dari bagian bawah kartu** seperti keluar dari mesin cetak, lengkap dengan nama tanaman dan QR!
    - Kartu 1 bergeser ke belakang (sedikit buram), sementara **Kartu 2 (Mode Offline & Web)** meluncur maju ke fokus tajam!
    - Di pojok atas Kartu 2, bar sinyal & ikon Wi-Fi **padam lalu tercoret garis merah** (*"Offline"*), namun sakelar hijau langsung bergeser **`ON ✓`** dan daftar tanaman di dalam kartu **tetap di-scroll mulus tanpa gangguan**!
- **Animasi Rigging Semi:**
  - Saat ikon sinyal tercoret merah, **Semi Rig** sempat menunjukkan ekspresi **terkejut kecil** (mata membulat melirik ke ikon Wi-Fi), lalu 0,5 detik kemudian langsung tersenyum lega & melambai riang saat sakelar **Siap Offline** menyala hijau!
- **Transisi ke Babak 7 (*Rapid Kinetic Cut*):** Kartu Offline melesat ke samping memicu kilasan 3 kata penutup.
- **Cue SFX:**
  - `0:46.2` *whoosh* (kartu 1 masuk) · `0:47.4` *click + paper-slide* (cetak label QR) · `0:49.0` *whoosh* (kartu 2 maju) · `0:49.8` *soft alert blip* (sinyal putus) · `0:50.5` *tactile switch click + ding* (mode offline aktif).

---

### Babak 7 — Kilasan Kinetik Penutup & QR *Scannable* Resmi (`0:53 – 1:00` · 7 dtk)
*Penutup tegas, bersih, dan berkesan untuk layar presentasi klien (mengangkat slogan resmi dari materi PDF).*

- **Teks di Layar:**
  - `0:53.0 – 0:54.3`: 3 kilasan layar penuh super cepat (`0.43 dtk` per kata, warna berganti: Hijau Tua → Emas → Hijau Cerah):
    1. **`Jelajahi.`**
    2. **`Pelajari.`**
    3. **`Lestarikan.`**
  - `0:54.4 – 1:00.0`:
    - Judul Utama: **AYO WUJUDKAN BUBAKAN YANG HIJAU**
    - Kartu QR Besar (*scannable* langsung dari layar presentasi): **`SCAN · BUBAKAN-GREEN.WEB.APP`**
    - Identitas Bawah: Logo resmi + **`Kelurahan Bubakan · KKN GIAT 17 UNNES`**
- **Animasi UI & Kamera:**
  - Tiga kata kinetik menembak beruntun, lalu kata **`Lestarikan.`** membuka *circular iris* menampilkan latar foto asli kebun hijau Kelurahan Bubakan dengan *slow cinematic zoom-in*.
  - Kartu QR putih meluncur elastis ke tengah layar dengan kilau tipis di sudutnya agar mudah dipindai langsung oleh klien/hadirin.
- **Animasi Rigging Semi:**
  - **Semi Rig** melompat ringan di sisi kanan kartu QR, mata melirik ke kartu QR sambil tangan kirinya **menunjuk jelas ke arah QR code**, lalu menoleh ke penonton, berkedip hangat, dan melambai menutup video!
- **Cue SFX:**
  - `0:53.0`, `0:53.43`, `0:53.86` 3× *kinetic thump* bertahap naik · `0:54.3` *open whoosh* · `0:54.9` *bright pop* (QR muncul) · `0:55.3` *warm triumph chord* (penutup bersih, lalu hening mantap di 3 detik terakhir agar klien nyaman memindai QR).

---

## Bagian 4 — Ringkasan Checklist Sebelum Produksi (Mohon Review & ACC)

Silakan Bapak/Ibu/Kakak tinjau dan beri masukan sebelum saya mulai membangun kode animasi & merender video final:

1. **Gaya Visual & Anti-PPT:** Apakah konsep **UI Hidup (*Rebuilt Live UI*) + Rigging Vektor Semi + 3D Floating Cards + Macro Zoom** di 7 babak di atas sudah sesuai ekspektasi referensi `pIBtfAdmkJc` & Duolingo Ads?
2. **Alur & Pilihan Fitur:** Apakah 7 babak (`Intro/Morph` → `Beranda & Scan QR` → `Detail Cabai & Mandarin` → `Peta 3D 6 Kebun & Rute` → `Search Jahe & Kuis 100` → `Admin Cetak QR & Offline` → `CTA QR Finale`) sudah mencakup seluruh pesan utama klien tanpa ada yang kurang atau berlebih?
3. **Copywriting & Bahasa:** Apakah ada kalimat/istilah di layar yang ingin diganti, dipersingkat, atau disesuaikan?
4. **Audio SFX-Only:** Apakah sudah setuju menggunakan **SFX interaksi + suara Mandarin asli (`Cabai` & `Jahe`) + suara benar kuis (`sound_correct.mp3`)** tanpa musik latar (*backsound*)?

> **Setelah Anda menyatakan ACC (atau memberikan revisi naskah), saya akan langsung membangun komponen `SemiRig` vektor hidup, seluruh layar `LiveAppUI`, dan merender video final `1080×1920` `60fps` `60 detik`.**
