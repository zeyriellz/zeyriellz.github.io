# Website Portofolio Pribadi — Nety Sulistyorini

Repository *source code* website portofolio pribadi **Nety Sulistyorini** (Mahasiswa D-IV Sistem Informasi Bisnis, Politeknik Negeri Malang) yang berfokus pada bidang **Auditor TI**, **Analis Sistem**, dan **Analis Data**. Website ini dirancang formal, bersih (*flat & clean*), responsif, mendukung mode Terang/Gelap (*Light/Dark Mode*), bilingual (**Indonesia | English** dengan default Bahasa Indonesia), serta dilengkapi halaman preview & unduh CV A4 interaktif.

---

## Palet Warna (Sunset Coral & Sky Breeze)

Seluruh desain antarmuka menggunakan **5 warna utama** berikut dengan pembagian peran yang terstruktur agar harmonis, estetis, dan selalu memiliki kontras tinggi (tidak menyatu dengan latar belakang):

| Nama Warna | Kode Hex | Peran & Penggunaan di Website |
| :--- | :--- | :--- |
| **Sunset Coral** | `#FF6F61` | Aksen utama hangat: isi tombol CTA utama, filter proyek aktif, garis indikator progres *scroll*, dan sorotan kartu unggulan. |
| **Coral Blush** | `#FF9A8B` | Keadaan *hover* tombol utama, aksen garis penghargaan/audit, dan transisi gradien hangat. |
| **Peach Cream** | `#FFC3A0` | Latar tipis (*tint*) hangat untuk badge proyek/audit, ujung gradien *skill bar*, dan sorotan lembut kartu. |
| **Sky Blue** | `#A1C4FD` | Aksen sejuk sekunder: garis tepi (*border*) tag kategori, *hover* kartu terminal profil, dan *scrollbar*. |
| **Ice Mist** | `#C2E9FB` | Permukaan lembut (*soft surface*): dasar kanvas Light Mode (`#F4FAFE`), latar tag keahlian, kotak kode JSON, dan pill navigasi aktif. |

### Aturan Keterbacaan & Kontras

Agar teks tetap tajam dan tidak pernah tenggelam pada latar belakang pastel maupun gelap:

* **Light Mode (Default):**
  * Kanvas halaman menggunakan putih-biru lembut (`#F4FAFE`) dengan kartu putih bersih (`#FFFFFF`) dan border lembut turunan Sky Blue (`#D6E9FA`).
  * Teks utama memakai **Deep Slate Ink (`#1E293B`)** dan teks sekunder **Charcoal Grey (`#475569`)** sehingga kontras tetap tajam baik di atas kartu putih, `#C2E9FB`, `#FFC3A0`, maupun di dalam tombol `#FF6F61`.
  * Teks aksen kecil di atas latar putih menggunakan turunan Coral gelap (`#C93B2F`) agar memenuhi standar keterbacaan WCAG AA.
* **Dark Mode:**
  * Kanvas menggunakan **Midnight Slate (`#0F172A`)** dengan kartu **`#1E293B`**, teks utama **`#F8FAFC`**, dan teks sekunder **`#CBD5E1`**.
  * Warna aksen langsung menggunakan `#FF9A8B`, `#FFC3A0`, `#A1C4FD`, dan `#C2E9FB` yang kontrasnya tinggi di atas latar gelap, sementara teks di atas tombol `#FF6F61` tetap memakai `#0F172A`.

---

## Fitur Utama Website

* **Mode Terang & Gelap (*Light / Dark Toggle*):** Tersimpan otomatis di `localStorage` dan tersinkron antara halaman utama dan halaman CV.
* **Dukungan Dual Bahasa (`ID | EN`):** Default Bahasa Indonesia, dapat diubah langsung ke Bahasa Inggris di seluruh halaman portofolio maupun halaman CV.
* **Halaman Preview CV A4 ([`cv/index.html`](cv/index.html)):**
  * Menampilkan pratinjau CV format A4 ATS-friendly secara langsung dalam Bahasa Indonesia maupun Bahasa Inggris.
  * Tombol **Unduh PDF** otomatis menyesuaikan bahasa aktif ([`CV_Nety_Sulistyorini_ID.pdf`](assets/cv/CV_Nety_Sulistyorini_ID.pdf) atau [`CV_Nety_Sulistyorini_EN.pdf`](assets/cv/CV_Nety_Sulistyorini_EN.pdf)).
  * Tombol **Cetak / Print** dengan stylesheet `@media print` rapi berukuran A4.
* **Sorotan Proyek & Modal Spesifikasi:** **Evento**, **Simulasi Audit TI Bank BCA (COBIT 2019)**, **ReWorth**, **Sistem Informasi Lab Teknologi Data**, **K3-PowerGrid**, **NavTour (Smart Tourism AR & GPS)**, **TheLook E-Commerce (Business Intelligence & Power BI)**, **Data Warehouse Penjualan E-Commerce (Pentaho ETL)**, **Latihan Modeling 3D — Jar Kosmetik (Blender 5.3)**, dan **Flutter Fundamental (Part 1)**.
* **Galeri Bento Organisasi & Kepemimpinan:** Tata letak grid responsif tanpa caption bertumpuk, dilengkapi **Lightbox** layar penuh saat foto diklik.
* **Formulir Kontak Anti-Spam:** Validasi input *real-time*, verifikasi matematika, dan pengiriman draf pesan langsung ke Gmail.

---

## Struktur Direktori

```text
zeyriellz.github.io/
├── index.html                                  # Halaman portofolio utama
├── style.css                                   # Sistem variabel palet warna & animasi
├── script.js                                   # Logika tema, terjemahan ID/EN, filter, modal, lightbox & form
├── cv/
│   └── index.html                              # Halaman preview CV interaktif (ID/EN), unduh PDF & cetak A4
├── assets/
│   ├── logo-n.png                              # Logo monogram N transparan
│   ├── profile-nety.jpg                        # Foto potret kartu profil
│   ├── cv/
│   │   ├── CV_Nety_Sulistyorini_ID.pdf # File CV PDF Bahasa Indonesia
│   │   └── CV_Nety_Sulistyorini_EN.pdf # File CV PDF Bahasa Inggris
│   └── photo/                                  # Koleksi foto organisasi & kepemimpinan
├── CNAME                                       # Konfigurasi custom domain (nesslty.my.id)
└── README.md                                   # Dokumentasi proyek & panduan palet warna
```
