# Changelog

Semua perubahan penting pada proyek **KlirPay** dicatat di file ini.
Format mengikuti prinsip Keep a Changelog, dengan penambahan catatan interaksi bersama AI agent.

**Versi repositori ini:** PRD Only (AI hanya diberi PRD di `README.md`)
**Alat AI:** _(isi sesuai alat yang dipakai)_

---

## [Belum dirilis]

### Rencana
- Deploy ke Vercel atau Netlify dan isi link di PRD.
- Uji manual seluruh alur di peramban dan catat temuan.

---

## [0.2.1] - Desember 2026

### Diubah
- `README.md`: bagian struktur repositori dan label link (Website) diperbarui; isi PRD tidak berubah.

---

## [0.2.0] - 2026-11-29

### Ditambahkan
- Aplikasi React + Vite + TypeScript sesuai PRD: Beranda, Isi Saldo, Kirim Uang, Konfirmasi, PIN (simulasi), Status transaksi otomatis, Notifikasi, Bukti transaksi, dan Riwayat.
- Pengaturan simulasi untuk memicu transaksi gagal dan tombol reset data.
- Bagian "Cara Menjalankan" di `README.md` (isi PRD tidak diubah).

### Catatan proses
- Alat AI: Claude (chat di claude.ai), bukan AI agent.
- Prompt: meminta aplikasi dibuat dari PRD (`README.md`) saja, tanpa UX Skill dan agent.md.
- Hasil: build produksi berhasil (`tsc --noEmit` dan `vite build`).
- Keputusan penafsiran PRD: biaya admin hanya diterapkan pada Kirim Uang (PRD tidak merinci biaya untuk Isi Saldo); saldo diperbarui saat transaksi selesai, bukan saat diproses.
- Belum diuji: pengujian manual alur di peramban dan uji coba dengan pengguna.

---

## [0.1.0] - 2026-11-29

### Ditambahkan
- PRD awal dalam `README.md` (latar belakang masalah, user story, kebutuhan fungsional dan UX, alur layar, aturan simulasi, kriteria keberhasilan).
- `CHANGELOG.md` awal.

### Catatan proses
- Prompt: _(belum ada, akan diisi saat mulai memakai Claude Code)_
- Hasil: _(belum ada)_

---

## Format catatan untuk setiap iterasi berikutnya

Salin blok di bawah ini ke bagian atas (di bawah "Belum dirilis") setiap selesai satu iterasi dengan AI.

```markdown
## [x.y.z] - YYYY-MM-DD

### Ditambahkan
- ...

### Diubah
- ...

### Diperbaiki
- ...

### Catatan proses
- Prompt: ringkasan perintah yang diberikan ke Claude Code
- Hasil: apa yang berhasil dibuat
- Masalah: hal yang tidak sesuai PRD atau perlu diperbaiki
- Keputusan: apa yang kamu minta ubah, dan alasannya
```
