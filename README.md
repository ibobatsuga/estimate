# EstiMate — Kalkulator RAB Bengkel Las Widodo

Aplikasi Web Progresif (PWA) Kalkulator HPP Fabrikasi Besi, Optimasi Kebutuhan Batang Besi 6m, Estimasi RAB Proyek, dan Generator Surat Penawaran Harga Resmi untuk **Bengkel Las Widodo**.

## ⚡ Fitur Utama

1. **Kalkulator Cepat Konstruksi & Hitung HPP**:
   - Pemilihan jenis konstruksi: Kanopi Carport, Pagar Minimalis/Tempa, Teralis Jendela, Railing Tangga/Balkon, Pintu Dorong/Lipat Henderson, Rangka Atap, dll.
   - Perhitungan otomatis kebutuhan material batang besi 6 meter dengan waste margin pemotongan dan estimasi sisa potongan.
   - Pilihan atap penutup (Alderon Twinwall, Spandek Pasir, Spandek Polos, Solarflat, Polikarbonat).
   - Biaya konsumabel (kawat las, batu gerinda, dynabolt, sealant) dan finishing cat (Duco + Epoxy Primer / Zinc Chromate / Powder Coating).
   - Biaya upah harian tukang + kenek serta biaya transportasi dan instalasi lapangan.
   - Target margin keuntungan fleksibel (% margin).
2. **Surat Penawaran Harga (RAB) Siap Cetak A4**:
   - Format surat penawaran resmi dengan kop Bengkel Las Widodo, nomor RAB, tanggal, spesifikasi teknis, harga satuan, total penawaran, dan terbilang rupiah otomatis.
   - Syarat & ketentuan pembayaran (DP 50%, termin 30%, pelunasan 20%) dan garansi 6 bulan.
   - Cetak langsung ke printer atau simpan PDF (*A4 printable*).
3. **Integrasi WhatsApp Sekali Klik**:
   - Tautan langsung pengiriman draf penawaran rapi dan sopan via WhatsApp ke nomor pelanggan.
4. **Manajemen Proyek & Tracking Pembayaran**:
   - Status pesanan: *Penawaran/Survey*, *DP Masuk (Proses Fabrikasi)*, *Pemasangan Lapangan*, *Selesai 100% & Lunas*.
   - Pencatatan cicilan DP dan pelunasan dengan kalkulasi sisa piutang otomatis.
5. **Katalog Master Harga Bahan**:
   - Tabel master harga satuan besi profil 6m, atap per m², cat, konsumabel, dan upah tukang yang dapat diperbarui kapan saja mengikuti fluktuasi harga toko besi.
6. **Rekapitulasi Finansial & Laba Rugi**:
   - Realisasi omset, total modal HPP, estimasi laba bersih, dan total piutang pelanggan.
7. **PWA Offline-First & Keamanan Data**:
   - Beroperasi penuh secara offline di HP tukang/bengkel tanpa server (`localStorage` & `ServiceWorker`).
   - Fitur Unduh Cadangan Lengkap (JSON), Pulihkan Data (JSON), dan Ekspor Proyek / Keuangan ke CSV.

---

## 🛠️ Teknologi

- **Frontend**: HTML5 Semantik, Vanilla ES6+ JavaScript, CSS3 Industrial Dark Theme (`#0b1120` & `#f59e0b`).
- **PWA**: Web App Manifest & Service Worker Cache.
- **Penyimpanan**: Browser LocalStorage (`estimate_widodo_v1`).

---

## 🚀 Menjalankan Secara Lokal

```bash
python3 -m http.server 8080
```
Buka `http://localhost:8080` pada peramban web Anda.
