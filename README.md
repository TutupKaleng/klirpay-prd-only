# KlirPay: Dompet Digital Simulasi dengan Status Transaksi yang Jelas

> **Product Requirements Document (PRD)** | Versi 0.1 (draf) | 29 November 2026
> Penyusun: Deca Finandi Ananda | Mata kuliah: Rekayasa Interaksi (UX)

KlirPay adalah aplikasi web **simulasi** dompet digital yang dirancang agar pengguna selalu yakin apakah transaksinya berhasil, berapa biaya yang dibayar, dan di mana bukti transaksinya. Rancangan ini diturunkan dari hasil wawancara dengan pengguna ShopeePay (Worksheet 5) dan dikembangkan melalui Empathy Map, User Journey, User Story, serta wireframe (Worksheet 6, 7, 8, dan 12).

> **Catatan penting:** KlirPay tidak memproses uang sungguhan dan tidak terhubung ke bank atau layanan pembayaran mana pun. Semua saldo, biaya, dan transaksi adalah data simulasi untuk keperluan pembelajaran.

---

## 1. Latar Belakang dan Masalah

Wawancara dengan 4 pengguna aktif ShopeePay (mahasiswa berusia 20-21 tahun, kode U1-U4) menunjukkan pola yang sama:

- Keempat pengguna pernah mengalami status transaksi yang terlambat atau tidak jelas, lalu menanganinya dengan **menunggu dan mengecek riwayat secara manual**.
- Keluhan muncul tidak hanya saat transfer, tetapi juga saat **isi saldo** (U2, U3).
- Tidak adanya **pemberitahuan yang jelas** setelah transaksi membuat pengguna ragu apakah uang sudah terkirim (U4).
- Pengguna **sadar biaya** dan memperhatikan kuota gratis admin agar tidak terkena biaya tambahan (U1).
- Pengguna membutuhkan **bukti transaksi** yang mudah dibuka (U1).

Kutipan pengguna:

- "Saya pernah merasa ragu ketika belum mendapatkan pemberitahuan yang jelas setelah transaksi." (U4)
- "Aku sempat khawatir, jadi aku cek riwayat transaksi dan menunggu beberapa saat sampai saldonya masuk." (U3)

**Insight utama:** masalahnya bukan pada proses transaksi, tetapi pada **rasa tidak pasti sesudahnya**. Kejelasan biaya sama pentingnya dengan kejelasan status.

## 2. Tujuan dan Non-Tujuan

### Tujuan

1. Pengguna dapat melihat status transaksi (Diproses, Berhasil, Gagal) yang diperbarui otomatis tanpa membuka riwayat.
2. Pengguna mengetahui seluruh rincian biaya dan total potongan **sebelum** mengonfirmasi.
3. Pengguna menerima pemberitahuan yang jelas setiap kali transaksi selesai atau gagal.
4. Pengguna dapat membuka bukti transaksi dengan cepat.

### Non-tujuan (di luar lingkup)

- Memproses pembayaran atau uang sungguhan.
- Integrasi dengan bank, QRIS, atau payment gateway.
- Autentikasi dan keamanan tingkat produksi (PIN hanya simulasi).
- Fitur kredit, pinjaman, atau promo.

## 3. Target Pengguna

**Pengguna utama:** mahasiswa dan pekerja muda (sekitar 17-40 tahun) yang rutin mengisi saldo, mengirim uang, dan membayar secara nontunai lewat smartphone.

### Persona: Nadia Rahma (21 tahun, mahasiswa)

| Aspek | Deskripsi |
|---|---|
| Goal | Menyelesaikan pembayaran, transfer, dan isi saldo dengan cepat; yakin transaksinya benar-benar berhasil |
| Behavior | Memakai dompet digital beberapa kali sebulan hingga 3-5 kali seminggu; mengecek riwayat dan menunggu saat status belum berubah; memperhatikan kuota gratis admin |
| Pain point | Khawatir saat status belum berubah; tidak ada pemberitahuan yang jelas; harus mengecek manual tanpa kepastian |
| Need | Status transaksi yang cepat diperbarui; pemberitahuan jelas; rincian biaya yang jelas; bukti transaksi mudah diakses |

*Persona bersifat fiktif dan disusun dari hasil wawancara Worksheet 5.*

## 4. User Stories

| ID | User story | Kriteria penerimaan |
|---|---|---|
| US-1 | As a pengguna KlirPay, I want to melihat status transaksi (berhasil, pending, atau gagal) yang diperbarui langsung setelah transaksi, so that saya tidak perlu menunggu dan mengecek riwayat secara manual. | Status muncul di layar hasil transaksi dan berubah otomatis tanpa memuat ulang halaman. |
| US-2 | As a pengguna KlirPay, I want to melihat status isi saldo beserta perkiraan waktu saldo masuk, so that saya tidak khawatir saat saldo belum langsung bertambah. | Layar status isi saldo menampilkan label status dan perkiraan waktu; saldo bertambah otomatis saat berhasil. |
| US-3 | As a pengguna KlirPay, I want to menerima notifikasi yang jelas setelah transaksi selesai atau gagal, so that saya tidak ragu apakah uang sudah terkirim. | Notifikasi memuat hasil, nominal, dan penerima; untuk status gagal memuat langkah berikutnya. |
| US-4 | As a pengguna KlirPay, I want to melihat nominal, penerima, biaya admin, sisa kuota gratis admin, dan total potongan di layar konfirmasi, so that saya dapat memastikan transaksi benar dan terhindar dari biaya tambahan. | Semua rincian terlihat tanpa scroll pada layar ponsel umum. |
| US-5 | As a pengguna KlirPay, I want to membuka bukti transaksi dengan mudah dari notifikasi atau riwayat transaksi, so that saya memiliki bukti bahwa transaksi sudah berhasil. | Bukti dapat dibuka maksimal dua ketukan dari layar status atau riwayat. |

## 5. Kebutuhan Fungsional (Functional Requirements)

| ID | Kebutuhan | Terkait |
|---|---|---|
| FR-1 | Aplikasi menampilkan beranda berisi saldo, menu Isi Saldo, Kirim Uang, dan Riwayat, serta transaksi terakhir. | US-1 |
| FR-2 | Pengguna dapat membuat transaksi **Kirim Uang** dengan mengisi penerima dan nominal. | US-1, US-4 |
| FR-3 | Pengguna dapat membuat transaksi **Isi Saldo** dengan memilih nominal. | US-2 |
| FR-4 | Aplikasi memvalidasi input: penerima wajib diisi, nominal minimal Rp 1.000, dan nominal kirim tidak melebihi saldo. | US-4 |
| FR-5 | Layar konfirmasi menampilkan penerima, nominal, biaya admin, sisa kuota gratis admin, dan total potongan. | US-4 |
| FR-6 | Pengguna memasukkan PIN 6 digit (simulasi) untuk menyetujui transaksi. | US-1 |
| FR-7 | Setiap transaksi memiliki status **Diproses, Berhasil, atau Gagal** yang diperbarui otomatis (simulasi). | US-1, US-2 |
| FR-8 | Aplikasi menampilkan notifikasi saat status transaksi berubah menjadi Berhasil atau Gagal. | US-3 |
| FR-9 | Aplikasi menyimpan riwayat transaksi lengkap dengan status, waktu, dan rincian biaya. | US-5 |
| FR-10 | Aplikasi menyediakan bukti transaksi (nomor transaksi, status, penerima, nominal, biaya, total) yang dapat dibuka dari layar status, notifikasi, dan riwayat. | US-5 |
| FR-11 | Saldo diperbarui otomatis sesuai hasil transaksi. | US-2 |
| FR-12 | Aplikasi menyediakan **pengaturan simulasi** untuk memicu transaksi gagal agar kondisi error dapat diuji. | US-3 |

## 6. Kebutuhan UX (UX Requirements)

| ID | Kebutuhan | Terkait |
|---|---|---|
| UXR-1 | Status ditampilkan dengan **label teks** dan warna yang jelas (hijau, kuning, merah); status tidak hanya bergantung pada warna. | US-1 |
| UXR-2 | Status transaksi terlihat tanpa harus membuka riwayat. | US-1 |
| UXR-3 | Proses yang sedang berjalan disertai indikator dan perkiraan waktu dalam bahasa awam. | US-2 |
| UXR-4 | Seluruh rincian biaya terbaca tanpa scroll pada layar konfirmasi; total potongan ditampilkan menonjol. | US-4 |
| UXR-5 | Pesan kesalahan memakai bahasa awam, menyebut penyebab, dan memberi langkah perbaikan. | US-3 |
| UXR-6 | Bukti transaksi dapat dijangkau maksimal dua ketukan dari layar status atau riwayat. | US-5 |
| UXR-7 | Istilah, tombol, dan navigasi konsisten di seluruh layar (misalnya "Kirim Uang", "Konfirmasi", "Kembali", "Selesai"). | Semua |
| UXR-8 | Area promosi (jika ada) dipisah dari menu transaksi agar tidak menutupi fitur utama. | Semua |
| UXR-9 | Tampilan responsif untuk ponsel, mendukung navigasi keyboard, dan kontras teks yang memadai. | Semua |

## 7. Alur Pengguna dan Struktur Layar

Alur utama (Kirim Uang):

```
Beranda -> Isi data -> Konfirmasi -> Masukkan PIN -> Status transaksi -> Bukti transaksi -> Beranda
```

| No | Layar | Tujuan | Komponen utama |
|---|---|---|---|
| 1 | Beranda | Melihat saldo dan memilih aktivitas | Kartu saldo, menu (Isi Saldo, Kirim Uang, Riwayat), transaksi terakhir |
| 2 | Isi data | Mengisi penerima dan nominal | Kolom penerima, kolom nominal, nominal cepat, pesan kesalahan, tombol Lanjut |
| 3 | Konfirmasi | Memeriksa rincian sebelum menyetujui | Rincian biaya, total potongan, tombol Konfirmasi dan Ubah data |
| 4 | Masukkan PIN | Menyetujui transaksi | Indikator PIN, papan angka |
| 5 | Status transaksi | Memberi kepastian hasil | Label status, notifikasi, ringkasan, tombol Lihat bukti |
| 6 | Bukti transaksi | Menyimpan dan membagikan bukti | Detail transaksi, tombol Bagikan dan Selesai |
| 7 | Riwayat | Melihat semua transaksi | Daftar transaksi dengan status, akses ke bukti |

Alur Isi Saldo memakai pola yang sama (pilih nominal, konfirmasi, status, bukti). Wireframe dan prototype awal dibuat pada Worksheet 12.

## 8. Aturan Simulasi

Seluruh nilai berikut adalah **data contoh** dan bukan aturan layanan nyata.

| Aturan | Nilai |
|---|---|
| Saldo awal | Rp 250.000 |
| Nominal minimum | Rp 1.000 |
| Kuota gratis admin | 5 transaksi per bulan (simulasi) |
| Biaya admin setelah kuota habis | Rp 1.000 per transaksi (simulasi) |
| Durasi status "Diproses" | Sekitar 2-3 detik |
| Hasil transaksi | Berhasil secara default; Gagal bila pengaturan simulasi gagal diaktifkan |
| Penyimpanan data | Lokal di peramban (tanpa server) |

## 9. Model Data (Sederhana)

- **Wallet:** `balance`, `freeFeeQuotaRemaining`
- **Transaction:** `id`, `type` (topup atau transfer), `counterparty`, `amount`, `fee`, `total`, `status` (processing, success, failed), `createdAt`, `completedAt`
- **Notification:** `id`, `transactionId`, `message`, `createdAt`, `read`

## 10. Kriteria Keberhasilan

| Metrik | Target |
|---|---|
| Status transaksi terlihat tanpa membuka riwayat | 100% layar hasil transaksi |
| Ketukan untuk membuka bukti transaksi dari layar status | 2 ketukan atau kurang |
| Rincian biaya terbaca tanpa scroll pada layar konfirmasi | Ya, pada ponsel umum |
| Alur utama dapat diselesaikan dari awal sampai bukti transaksi | 6 layar tanpa kebingungan (uji coba) |
| Uji coba dengan 3-5 pengguna (mis. narasumber Worksheet 5) | Pengguna dapat menyebut status dan total biaya tanpa bantuan |

## 11. Asumsi dan Risiko

> **Important: Assumption != Evidence.** Asumsi berikut perlu divalidasi.

- Pengguna cenderung langsung menekan Konfirmasi tanpa membaca rincian biaya kecuali ditampilkan menonjol.
- Pengguna menganggap transaksi gagal jika status tidak segera berubah, lalu mengulang transaksi.
- Pengguna lebih tenang bila total biaya dan status tampil dalam satu layar.
- **Risiko:** simulasi status otomatis tidak mencerminkan keterlambatan nyata di sistem pembayaran; hasil uji coba hanya menguji pemahaman antarmuka.

## 12. Rencana Teknis (Usulan)

| Aspek | Usulan |
|---|---|
| Aplikasi | Web app responsif (mobile first) |
| Teknologi | React + Vite (TypeScript), tanpa backend |
| Penyimpanan | `localStorage` |
| Deployment | Vercel atau Netlify |
| Alat pengembangan | Asisten AI (alat yang dipakai dicatat di `CHANGELOG.md`) |

## 13. Struktur Repositori

```
.
├── README.md        # PRD ini
├── CHANGELOG.md     # Catatan perubahan
├── src/             # Source code aplikasi
└── (khusus versi PRD + UX Skill, di root repo)
    ├── AGENTS.md
    ├── UX-SPEC.md
    ├── DESIGN-SYSTEM.md
    ├── INTERACTION-SPEC.md
    ├── ACCEPTANCE-CRITERIA.md
    └── COMPARISON.md
```

## 14. Rencana Pengerjaan

| Tahap | Isi |
|---|---|
| 1 | PRD (dokumen ini) dan changelog awal |
| 2 | Pembuatan aplikasi oleh AI agent berdasarkan PRD |
| 3 | Deployment dan pengujian alur utama |
| 4 | Dokumentasi perubahan di `CHANGELOG.md` |

## 15. Link

- Repositori GitHub: _(isi setelah dibuat)_
- Website (deployment): _(isi setelah deploy)_
- Prototype awal (Worksheet 12): https://claude.ai/artifact/ECbzZNs1TS8rm9XhM5KSvb

## 16. Riwayat Perubahan Dokumen

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 29 November 2026 | Draf awal PRD |

## 17. Cara Menjalankan

Prasyarat: Node.js (versi LTS) dan npm.

```bash
npm install
npm run dev      # jalankan di http://localhost:5173
npm run build    # build produksi ke folder dist/
npm run preview  # coba hasil build
```

Alur uji cepat: Beranda, Kirim Uang, isi nominal, Lanjut, Konfirmasi dan masukkan PIN (angka apa saja, 6 digit), lihat status berubah dari Diproses menjadi Berhasil, buka bukti transaksi. Aktifkan "Buat transaksi berikutnya gagal" di beranda untuk menguji kondisi gagal. Data tersimpan di `localStorage`; gunakan tombol "Reset data simulasi" untuk mengulang.
