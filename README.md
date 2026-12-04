# 🚀 Website Portofolio Pribadi — Nety Sulistyorini

Halo! Ini adalah repo *source code* untuk website portofolio pribadi saya. Website ini saya bangun sebagai "rumah digital" untuk menampilkan profil, latar belakang akademik, proyek-proyek yang pernah saya kerjakan, serta keahlian yang saya miliki di bidang Sistem Informasi Bisnis.

Saya mendesainnya dengan tampilan modern, responsif, dan dilengkapi animasi yang mulus—tanpa mengorbankan kenyamanan pengguna saat membacanya.

---

## 🎨 Palet Warna

Biar tampilannya konsisten dan enak dilihat, berikut kombinasi warna yang saya pakai:

* **Latar Belakang Utama:** `#1A0B2E` (Biru-Ungu Gelap)
* **Kartu Glassmorphism:** `#3F194D` (Ungu Gelap, opasitas 60%, dengan efek `backdrop-blur-xl`)
* **Aksen Utama:** `#C91C7A` (Neon Magenta) & `#FFCA06` (Kuning Neon / Emas)
* **Aksen Sekunder:** `#68097E` (Ungu Terang) & `#FFA726` (Amber)
* **Teks & Paragraf:** Putih bersih & slate terang (`#F8FAFC`, `#E2E8F0`, `#D8B4E2`) biar tetap nyaman dibaca.

---

## 🌟 Fitur & Efek Visual

Beberapa hal yang saya tonjolkan di website ini:

**Latar Belakang Futuristik:**
* Aurora bercahaya yang melayang pelan dengan warna Magenta, Ungu Gelap, dan Emas, digerakkan pakai efek *parallax ScrollTrigger*.
* Lapisan *grid* matriks dengan sorotan cahaya di tengah layar.
* Kursor dinamis dua warna (Magenta & Kuning) yang ikut bergerak mengikuti *mouse*.

**Nama Berkilau:**
* Nama saya ditampilkan dengan gradasi teks bercahaya yang mengalir dari Kuning Emas ke Magenta, ditambah bayangan neon agar makin menonjol.

**Tombol Aksi:**
* Tombol "Let's Connect" & "Explore Projects" pakai gradien dari Magenta ke Ungu, dengan garis tepi bercahaya Kuning Emas.

**Kartu Kaca (Glassmorphism):**
* Latar belakang transparan dengan opasitas 60%.
* Garis tepi tipis warna Kuning Emas dan Magenta yang menyala saat kursor diarahkan (*hover*).
* Ada efek sorotan lampu senter interaktif yang ikut bergerak mengikuti *mouse*.

**Animasi:**
* Saya menggunakan **GSAP 3 & ScrollTrigger** untuk bikin timeline masuk sinematik, efek *staggered fade-up* & *scale-up*, serta *parallax* latar belakang tanpa bikin tata letak berantakan.

**Header & Footer:**
* **Indikator Progres Scroll:** Garis gradien neon setebal 2.5px yang menempel di bawah *navbar sticky*.
* **Monogram & Status:** Badge berdenyut "Polinema D-IV SIB" dan tautan sosial (LinkedIn & GitHub) langsung di header.
* **Banner Kolaborasi:** Tombol 1-klik buat menghubungi dan menyalin alamat email, lengkap dengan notifikasi *toast* instan.
* **Footer Bento:** Menampilkan IPK (3.76), tautan proyek utama (Evento, ReWorth, Data Tech Lab), label metodologi (COBIT 2019, BPMN, MySQL, Looker), pusat komunikasi, jam digital (WIB GMT+7), dan tombol *Back-to-Top*.

---

## 📁 Struktur File

Berikut susunan direktori untuk kode sumber website ini:

```text
portofolio-nety/
│
├── index.html        # Struktur HTML5 semantik, konfigurasi Tailwind & CDN GSAP
├── style.css         # Variabel warna, garis tepi bercahaya & efek glassmorphism
├── script.js         # Timeline GSAP, parallax, kursor, sorotan & modal
└── README.md         # Dokumentasi & panduan penggunaan
