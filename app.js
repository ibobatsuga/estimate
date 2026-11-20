/**
 * EstiMate — Kalkulator RAB Bengkel Las Widodo
 * Sistem Estimasi HPP, Pemotongan Besi & Surat Penawaran Proyek
 * Versi: 2026112101
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'estimate_widodo_v1';

  // --- DATA AWAL (DEFAULT) ---
  const DEFAULT_DATA = {
    profil: {
      namaBengkel: 'Bengkel Las Widodo',
      pemilik: 'Widodo',
      noHp: '081234567890',
      alamat: 'Jl. Raya Sentra Konstruksi No. 45, Yogyakarta',
      rekening: 'BCA 0372819281 a.n. Widodo',
      garansi: '1. Garansi kebocoran atap & konstruksi selama 6 bulan.\n2. Pembayaran: DP 50% saat deal, 30% saat barang dikirim/rakit, 20% saat serah terima selesai.\n3. Penawaran berlaku selama 14 hari sejak diterbitkan.'
    },
    masterBahan: [
      // Kategori: Besi Profil (per batang 6m)
      { id: 'mat-1', kategori: 'besi', nama: 'Hollow Galvanis 40x60 t:1.6mm', satuan: 'Batang 6m', harga: 195000, ket: 'SNI Anti Karat Tebal' },
      { id: 'mat-2', kategori: 'besi', nama: 'Hollow Galvanis 40x60 t:1.4mm', satuan: 'Batang 6m', harga: 175000, ket: 'SNI Standar' },
      { id: 'mat-3', kategori: 'besi', nama: 'Hollow Galvanis 50x100 t:1.6mm', satuan: 'Batang 6m', harga: 320000, ket: 'Tiang Bentang Lebar' },
      { id: 'mat-4', kategori: 'besi', nama: 'Hollow Galvanis 40x40 t:1.4mm', satuan: 'Batang 6m', harga: 135000, ket: 'Rangka Kaso / Pagar' },
      { id: 'mat-5', kategori: 'besi', nama: 'Hollow Galvanis 20x40 t:1.4mm', satuan: 'Batang 6m', harga: 95000, ket: 'Jari-Jari Rangka' },
      { id: 'mat-6', kategori: 'besi', nama: 'Hollow Galvanis 20x20 t:1.2mm', satuan: 'Batang 6m', harga: 65000, ket: 'Isian Teralis' },
      { id: 'mat-7', kategori: 'besi', nama: 'Pipa Galvanis 1.5 inch t:1.4mm', satuan: 'Batang 6m', harga: 165000, ket: 'Railing / Tiang Pipa' },
      { id: 'mat-8', kategori: 'besi', nama: 'Pipa Galvanis 2.0 inch t:1.6mm', satuan: 'Batang 6m', harga: 220000, ket: 'Tiang Utama Pipa' },
      // Kategori: Atap Penutup (per m2)
      { id: 'mat-9', kategori: 'atap', nama: 'Atap Alderon Twinwall 10mm', satuan: 'm²', harga: 185000, ket: 'Peredam Panas & Suara' },
      { id: 'mat-10', kategori: 'atap', nama: 'Atap Alderon RS Single Layer', satuan: 'm²', harga: 95000, ket: 'Gelombang Ekonomis' },
      { id: 'mat-11', kategori: 'atap', nama: 'Atap Spandek Pasir 0.35mm', satuan: 'm²', harga: 75000, ket: 'Kedap Suara Hujan' },
      { id: 'mat-12', kategori: 'atap', nama: 'Atap Spandek Polos 0.30mm', satuan: 'm²', harga: 55000, ket: 'Standar Pabrik' },
      { id: 'mat-13', kategori: 'atap', nama: 'Atap Solarflat 3mm Solid', satuan: 'm²', harga: 340000, ket: 'Bening Seperti Kaca' },
      { id: 'mat-14', kategori: 'atap', nama: 'Atap Polikarbonat 5mm Solarite', satuan: 'm²', harga: 115000, ket: 'Transparan UV Protection' },
      { id: 'mat-15', kategori: 'atap', nama: 'Tanpa Atap (Pagar / Teralis / Railing)', satuan: 'm²', harga: 0, ket: 'Konstruksi Besi Saja' },
      // Kategori: Cat & Konsumabel
      { id: 'mat-16', kategori: 'cat', nama: 'Cat Duco Semprot + Epoxy Primer', satuan: 'Proyek', harga: 450000, ket: 'Duco Kompresor Halus' },
      { id: 'mat-17', kategori: 'cat', nama: 'Cat Zinc Chromate Anti Karat', satuan: 'Proyek', harga: 220000, ket: 'Primer Meni Standar' },
      { id: 'mat-18', kategori: 'konsumabel', nama: 'Paket Kawat Las & Mata Gerinda', satuan: 'Paket', harga: 180000, ket: 'Elektroda 2.6mm + Batu Gerinda' },
      { id: 'mat-19', kategori: 'konsumabel', nama: 'Paket Dynabolt, Baut Roofing & Sealant', satuan: 'Paket', harga: 150000, ket: 'Aksesoris Lapangan' },
      // Kategori: Upah
      { id: 'mat-20', kategori: 'upah', nama: 'Upah Tukang Las', satuan: 'Hari', harga: 150000, ket: 'Tenaga Ahli Fabrikasi' },
      { id: 'mat-21', kategori: 'upah', nama: 'Upah Kenek Las', satuan: 'Hari', harga: 100000, ket: 'Pembantu Perakitan' }
    ],
    proyek: [
      {
        id: 'proy-1',
        noRab: 'RAB-WDD-2026-001',
        namaProyek: 'Kanopi Minimalis Alderon Twinwall',
        konsumen: 'Bp. Hendra',
        noHp: '081398765432',
        alamat: 'Perum Griya Asri Blok B No. 12, Sleman',
        jenis: 'Kanopi',
        panjang: 6.0,
        lebar: 3.5,
        luas: 21.0,
        rangkaUtamaNama: 'Hollow Galvanis 40x60 t:1.6mm',
        rangkaIsianNama: 'Hollow Galvanis 40x40 t:1.4mm',
        atapNama: 'Atap Alderon Twinwall 10mm',
        finishingCat: 'Cat Duco Semprot + Epoxy Primer',
        biayaMaterial: 4520000,
        biayaKonsumabel: 330000,
        biayaCat: 450000,
        biayaUpah: 1400000,
        biayaTransport: 250000,
        hppModal: 6950000,
        marginPersen: 35,
        profitNominal: 2500000,
        hargaPenawaran: 9450000,
        hargaPerMeter: 450000,
        terbayar: 5000000,
        sisaBayar: 4450000,
        status: 'DP Masuk',
        tanggal: '2026-11-18'
      },
      {
        id: 'proy-2',
        noRab: 'RAB-WDD-2026-002',
        namaProyek: 'Pagar Dorong Minimalis Woodplank',
        konsumen: 'Ibu Siska',
        noHp: '085712349876',
        alamat: 'Jl. Kaliurang Km 9, Ngaglik',
        jenis: 'Pagar',
        panjang: 5.0,
        lebar: 1.8,
        luas: 9.0,
        rangkaUtamaNama: 'Hollow Galvanis 40x60 t:1.6mm',
        rangkaIsianNama: 'Hollow Galvanis 20x40 t:1.4mm',
        atapNama: 'Tanpa Atap (Pagar / Teralis / Railing)',
        finishingCat: 'Cat Duco Semprot + Epoxy Primer',
        biayaMaterial: 2450000,
        biayaKonsumabel: 280000,
        biayaCat: 320000,
        biayaUpah: 850000,
        biayaTransport: 250000,
        hppModal: 4150000,
        marginPersen: 40,
        profitNominal: 1700000,
        hargaPenawaran: 5850000,
        hargaPerMeter: 650000,
        terbayar: 3000000,
        sisaBayar: 2850000,
        status: 'Pemasangan',
        tanggal: '2026-11-19'
      },
      {
        id: 'proy-3',
        noRab: 'RAB-WDD-2026-003',
        namaProyek: 'Teralis Jendela Minimalis 6 Titik',
        konsumen: 'Bp. Dwi Hartanto',
        noHp: '082155667788',
        alamat: 'Jl. Bantul Km 7, Sewon',
        jenis: 'Teralis',
        panjang: 8.0,
        lebar: 1.5,
        luas: 12.0,
        rangkaUtamaNama: 'Hollow Galvanis 40x40 t:1.4mm',
        rangkaIsianNama: 'Hollow Galvanis 20x20 t:1.2mm',
        atapNama: 'Tanpa Atap (Pagar / Teralis / Railing)',
        finishingCat: 'Cat Duco Semprot + Epoxy Primer',
        biayaMaterial: 1650000,
        biayaKonsumabel: 180000,
        biayaCat: 220000,
        biayaUpah: 700000,
        biayaTransport: 200000,
        hppModal: 2950000,
        marginPersen: 42,
        profitNominal: 1250000,
        hargaPenawaran: 4200000,
        hargaPerMeter: 350000,
        terbayar: 4200000,
        sisaBayar: 0,
        status: 'Selesai',
        tanggal: '2026-11-15'
      }
    ]
  };

  // --- STATE RUNTIME ---
  let state = loadState();
  let hasilKalkulasiAktif = null;

  function loadState() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        return Object.assign({}, DEFAULT_DATA, JSON.parse(data));
      }
    } catch (e) {
      console.warn('Gagal membaca localStorage:', e);
    }
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Gagal menulis localStorage:', e);
    }
  }

  // --- FORMATTER HELPER ---
  function formatRupiah(angka) {
    const val = Number(angka) || 0;
    return 'Rp' + Math.round(val).toLocaleString('id-ID');
  }

  function getTanggalHariIniISO() {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  // Terbilang Rupiah Bahasa Indonesia
  function angkaTerbilang(nilai) {
    nilai = Math.floor(Math.abs(Number(nilai) || 0));
    const huruf = ['', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh', 'Sebelas'];
    let hasil = '';

    if (nilai < 12) {
      hasil = ' ' + huruf[nilai];
    } else if (nilai < 20) {
      hasil = angkaTerbilang(nilai - 10) + ' Belas';
    } else if (nilai < 100) {
      hasil = angkaTerbilang(Math.floor(nilai / 10)) + ' Puluh' + angkaTerbilang(nilai % 10);
    } else if (nilai < 200) {
      hasil = ' Seratus' + angkaTerbilang(nilai - 100);
    } else if (nilai < 1000) {
      hasil = angkaTerbilang(Math.floor(nilai / 100)) + ' Ratus' + angkaTerbilang(nilai % 100);
    } else if (nilai < 2000) {
      hasil = ' Seribu' + angkaTerbilang(nilai - 1000);
    } else if (nilai < 1000000) {
      hasil = angkaTerbilang(Math.floor(nilai / 1000)) + ' Ribu' + angkaTerbilang(nilai % 1000);
    } else if (nilai < 1000000000) {
      hasil = angkaTerbilang(Math.floor(nilai / 1000000)) + ' Juta' + angkaTerbilang(nilai % 1000000);
    }
    return hasil.trim() + ' Rupiah';
  }

  // --- INITIALIZATION ---
  document.addEventListener('DOMContentLoaded', () => {
    initNavigasi();
    initDropdownBahan();
    initKalkulator();
    renderDaftarProyek();
    renderMasterBahan();
    renderKeuangan();
    initPengaturan();
    initBackupRestore();
    initModals();
    registerServiceWorker();
  });

  // --- SERVICE WORKER ---
  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').catch(err => {
        console.warn('Gagal daftarkan service worker:', err);
      });
    }
  }

  // --- NAVIGASI TAB ---
  function initNavigasi() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.halaman');

    navItems.forEach(item => {
      item.addEventListener('click', () => {
        const targetId = item.getAttribute('data-target');
        navItems.forEach(n => n.classList.remove('aktif'));
        sections.forEach(s => s.classList.remove('aktif'));

        item.classList.add('aktif');
        const targetEl = document.getElementById(targetId);
        if (targetEl) targetEl.classList.add('aktif');

        if (targetId === 'hal-proyek') renderDaftarProyek();
        if (targetId === 'hal-katalog') renderMasterBahan();
        if (targetId === 'hal-keuangan') renderKeuangan();
      });
    });

    const btnBukaKalkulatorBaru = document.getElementById('btnBukaKalkulatorBaru');
    if (btnBukaKalkulatorBaru) {
      btnBukaKalkulatorBaru.addEventListener('click', () => {
        const tabCalc = document.querySelector('.nav-item[data-target="hal-kalkulator"]');
        if (tabCalc) tabCalc.click();
      });
    }
  }

  // --- DROPDOWN PILIHAN BAHAN ---
  function initDropdownBahan() {
    const selectRangka = document.getElementById('calcRangkaUtama');
    const selectIsian = document.getElementById('calcRangkaIsian');
    const selectAtap = document.getElementById('calcJenisAtap');

    const bahanBesi = state.masterBahan.filter(b => b.kategori === 'besi');
    const bahanAtap = state.masterBahan.filter(b => b.kategori === 'atap');

    if (selectRangka) {
      selectRangka.innerHTML = bahanBesi.map(b => 
        `<option value="${b.id}" ${b.id === 'mat-1' ? 'selected' : ''}>${b.nama} (${formatRupiah(b.harga)}/btg 6m)</option>`
      ).join('');
    }

    if (selectIsian) {
      selectIsian.innerHTML = bahanBesi.map(b => 
        `<option value="${b.id}" ${b.id === 'mat-4' ? 'selected' : ''}>${b.nama} (${formatRupiah(b.harga)}/btg 6m)</option>`
      ).join('');
    }

    if (selectAtap) {
      selectAtap.innerHTML = bahanAtap.map(a => 
        `<option value="${a.id}" ${a.id === 'mat-9' ? 'selected' : ''}>${a.nama} (${formatRupiah(a.harga)}/m²)</option>`
      ).join('');
    }
  }

  // --- KALKULATOR LOGIKA FABRIKASI & HPP ---
  function initKalkulator() {
    const inputs = [
      'calcPanjang', 'calcLebar', 'calcRangkaUtama', 'calcRangkaIsian',
      'calcJenisAtap', 'calcFinishingCat', 'calcHariKerja', 'calcJumlahTukang',
      'calcBiayaTransport', 'calcMarginPersen', 'calcJenisPekerjaan'
    ];

    inputs.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', hitungEstimasiRAB);
        el.addEventListener('change', hitungEstimasiRAB);
      }
    });

    const btnReset = document.getElementById('btnResetKalkulator');
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        document.getElementById('calcNamaProyek').value = 'Kanopi Minimalis Baru';
        document.getElementById('calcKonsumen').value = '';
        document.getElementById('calcNoHp').value = '';
        document.getElementById('calcPanjang').value = '6.0';
        document.getElementById('calcLebar').value = '3.5';
        document.getElementById('calcHariKerja').value = '4';
        document.getElementById('calcJumlahTukang').value = '2';
        document.getElementById('calcBiayaTransport').value = '250000';
        document.getElementById('calcMarginPersen').value = '30';
        hitungEstimasiRAB();
      });
    }

    // Tombol Simpan & Tampilkan RAB
    const btnSimpan = document.getElementById('btnSimpanProyek');
    const btnLihatRAB = document.getElementById('btnLihatSuratRAB');
    const btnKirimWa = document.getElementById('btnKirimPenawaranWa');

    if (btnSimpan) btnSimpan.addEventListener('click', simpanProyekDariKalkulator);
    if (btnLihatRAB) btnLihatRAB.addEventListener('click', () => {
      if (!hasilKalkulasiAktif) hitungEstimasiRAB();
      bukaSuratPenawaran(hasilKalkulasiAktif);
    });
    if (btnKirimWa) btnKirimWa.addEventListener('click', kirimPenawaranLangsungWa);

    // Hitung pertama kali saat load
    hitungEstimasiRAB();
  }

  function hitungEstimasiRAB() {
    const P = Math.max(0.1, parseFloat(document.getElementById('calcPanjang').value) || 6.0);
    const L = Math.max(0.1, parseFloat(document.getElementById('calcLebar').value) || 3.5);
    const luas = Number((P * L).toFixed(2));
    document.getElementById('displayLuas').textContent = `${luas.toFixed(2)} m²`;

    const jenisPekerjaan = document.getElementById('calcJenisPekerjaan').value;
    const rangkaUtamaId = document.getElementById('calcRangkaUtama').value;
    const rangkaIsianId = document.getElementById('calcRangkaIsian').value;
    const jenisAtapId = document.getElementById('calcJenisAtap').value;
    const finishingCatTipe = document.getElementById('calcFinishingCat').value;

    const hariKerja = parseInt(document.getElementById('calcHariKerja').value, 10) || 4;
    const jumlahTukang = parseInt(document.getElementById('calcJumlahTukang').value, 10) || 2;
    const biayaTransport = parseFloat(document.getElementById('calcBiayaTransport').value) || 250000;
    const marginPersen = parseFloat(document.getElementById('calcMarginPersen').value) || 30;

    const dataRangkaUtama = state.masterBahan.find(b => b.id === rangkaUtamaId) || state.masterBahan[0];
    const dataRangkaIsian = state.masterBahan.find(b => b.id === rangkaIsianId) || state.masterBahan[3];
    const dataAtap = state.masterBahan.find(b => b.id === jenisAtapId) || state.masterBahan[8];

    // Logika Pemotongan Batang 6 Meter:
    // 1. Rangka Utama: Keliling (2*(P+L)) + Tiang support (estimasi 2-4 tiang @3m = 6-12m)
    let meterTiang = 6;
    if (luas > 18) meterTiang = 9;
    if (luas > 30) meterTiang = 12;
    if (jenisPekerjaan === 'Pagar' || jenisPekerjaan === 'Teralis') meterTiang = 2; // Tiang engsel

    const totalMeterUtama = (2 * (P + L)) + meterTiang;
    // Faktor potong waste 8%
    const batangUtama = Math.ceil((totalMeterUtama * 1.08) / 6);
    const biayaRangkaUtama = batangUtama * dataRangkaUtama.harga;

    // 2. Rangka Isian: Kaso per 80cm atau jari-jari pagar per 10cm
    let jarakKaso = 0.85; // 85cm untuk kanopi
    if (jenisPekerjaan === 'Pagar' || jenisPekerjaan === 'Teralis' || jenisPekerjaan === 'Railing') {
      jarakKaso = 0.12; // 12cm untuk jari-jari pagar/railing
    }
    const jumlahKaso = Math.ceil(P / jarakKaso) + 1;
    const totalMeterIsian = jumlahKaso * L;
    const batangIsian = Math.ceil((totalMeterIsian * 1.08) / 6);
    const biayaRangkaIsian = batangIsian * dataRangkaIsian.harga;

    // 3. Atap (jika bukan pagar/teralis)
    let biayaAtap = 0;
    let luasAtapEfektif = 0;
    if (dataAtap.harga > 0) {
      luasAtapEfektif = Number((luas * 1.05).toFixed(2)); // overlap sambungan 5%
      biayaAtap = luasAtapEfektif * dataAtap.harga;
    }

    const totalBiayaMaterialBesiAtap = biayaRangkaUtama + biayaRangkaIsian + biayaAtap;

    // 4. Konsumabel (Kawat las, mata gerinda, dynabolt, sealant)
    const biayaKonsumabel = Math.max(150000, Math.round(luas * 18000));

    // 5. Cat & Finishing
    let biayaCat = 250000;
    if (finishingCatTipe === 'duco') biayaCat = Math.max(350000, Math.round(luas * 25000));
    else if (finishingCatTipe === 'powder') biayaCat = Math.max(600000, Math.round(luas * 50000));
    else if (finishingCatTipe === 'tanpa') biayaCat = 100000; // meni saja

    // 6. Upah Tukang & Kenek
    // Asumsi: Tukang Rp150k/hari, Kenek Rp100k/hari
    const upahPerHariTim = 150000 + ((jumlahTukang - 1) * 100000);
    const totalBiayaUpah = hariKerja * upahPerHariTim;

    // TOTAL HPP MODAL
    const totalHpp = totalBiayaMaterialBesiAtap + biayaKonsumabel + biayaCat + totalBiayaUpah + biayaTransport;

    // MARGIN PROFIT & HARGA PENAWARAN
    const profitNominal = Math.round(totalHpp * (marginPersen / 100));
    const hargaPenawaran = Math.round((totalHpp + profitNominal) / 10000) * 10000; // dibulatkan ke kelipatan 10k
    const hargaPerMeter = Math.round(hargaPenawaran / luas);

    // Tampilkan List Kebutuhan Material
    const listMaterialEl = document.getElementById('listKebutuhanMaterial');
    listMaterialEl.innerHTML = `
      <li>
        <span>${dataRangkaUtama.nama}:</span>
        <b>${batangUtama} btg 6m (${formatRupiah(biayaRangkaUtama)})</b>
      </li>
      <li>
        <span>${dataRangkaIsian.nama}:</span>
        <b>${batangIsian} btg 6m (${formatRupiah(biayaRangkaIsian)})</b>
      </li>
      ${dataAtap.harga > 0 ? `
      <li>
        <span>${dataAtap.nama}:</span>
        <b>${luasAtapEfektif} m² (${formatRupiah(biayaAtap)})</b>
      </li>` : ''}
      <li>
        <span>Estimasi Sisa Potongan Besi:</span>
        <b style="color: #94a3b8;">~${Math.round((batangUtama * 6) - totalMeterUtama)}m (Utama) & ~${Math.round((batangIsian * 6) - totalMeterIsian)}m (Isian)</b>
      </li>
    `;

    // Render ke kotak hasil
    document.getElementById('resBiayaMaterial').textContent = formatRupiah(totalBiayaMaterialBesiAtap);
    document.getElementById('resBiayaKonsumabel').textContent = formatRupiah(biayaKonsumabel);
    document.getElementById('resBiayaCat').textContent = formatRupiah(biayaCat);
    document.getElementById('resBiayaUpah').textContent = formatRupiah(totalBiayaUpah);
    document.getElementById('resBiayaTransport').textContent = formatRupiah(biayaTransport);

    document.getElementById('resTotalHpp').textContent = formatRupiah(totalHpp);
    document.getElementById('resProfitNominal').textContent = `+${formatRupiah(profitNominal)} (${marginPersen}%)`;
    document.getElementById('resHargaPenawaran').textContent = formatRupiah(hargaPenawaran);
    document.getElementById('resHargaPerMeter').textContent = `${formatRupiah(hargaPerMeter)} / m²`;

    hasilKalkulasiAktif = {
      namaProyek: document.getElementById('calcNamaProyek').value.trim() || 'Pekerjaan Las',
      konsumen: document.getElementById('calcKonsumen').value.trim() || 'Pelanggan',
      noHp: document.getElementById('calcNoHp').value.trim() || '',
      alamat: document.getElementById('calcAlamatProyek').value.trim() || '-',
      jenis: jenisPekerjaan,
      panjang: P,
      lebar: L,
      luas: luas,
      batangUtama: batangUtama,
      batangIsian: batangIsian,
      rangkaUtamaNama: dataRangkaUtama.nama,
      rangkaIsianNama: dataRangkaIsian.nama,
      atapNama: dataAtap.nama,
      finishingCatNama: finishingCatTipe === 'duco' ? 'Cat Duco Semprot + Epoxy Primer' : (finishingCatTipe === 'powder' ? 'Powder Coating Oven' : 'Cat Zinc Chromate Anti Karat'),
      biayaMaterial: totalBiayaMaterialBesiAtap,
      biayaKonsumabel: biayaKonsumabel,
      biayaCat: biayaCat,
      biayaUpah: totalBiayaUpah,
      biayaTransport: biayaTransport,
      hppModal: totalHpp,
      marginPersen: marginPersen,
      profitNominal: profitNominal,
      hargaPenawaran: hargaPenawaran,
      hargaPerMeter: hargaPerMeter,
      tanggal: getTanggalHariIniISO()
    };
  }

  function simpanProyekDariKalkulator() {
    if (!hasilKalkulasiAktif) hitungEstimasiRAB();

    const noRabBaru = `RAB-WDD-${new Date().getFullYear()}-${String(state.proyek.length + 1).padStart(3, '0')}`;
    const proyekBaru = Object.assign({}, hasilKalkulasiAktif, {
      id: 'proy-' + Date.now(),
      noRab: noRabBaru,
      terbayar: 0,
      sisaBayar: hasilKalkulasiAktif.hargaPenawaran,
      status: 'Penawaran'
    });

    state.proyek.unshift(proyekBaru);
    saveState();
    renderDaftarProyek();
    renderKeuangan();

    alert(`✅ Proyek ${proyekBaru.namaProyek} berhasil disimpan!\nNomor Penawaran: ${noRabBaru}\nTotal Penawaran: ${formatRupiah(proyekBaru.hargaPenawaran)}`);
  }

  // --- SURAT PENAWARAN RESMI & WHATSAPP ---
  function bukaSuratPenawaran(data) {
    const modal = document.getElementById('modalSuratRAB');

    document.getElementById('rabAlamatBengkel').textContent = `${state.profil.alamat} • WA: ${state.profil.noHp}`;
    document.getElementById('rabNomorSurat').textContent = `No: ${data.noRab || 'RAB-WDD-DRAFT'}`;
    document.getElementById('rabTanggalSurat').textContent = `Yogyakarta, ${new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`;
    document.getElementById('rabNamaPelanggan').textContent = data.konsumen || 'Pelanggan Terhormat';
    document.getElementById('rabLokasiPekerjaan').textContent = data.alamat || '-';
    document.getElementById('rabJudulPekerjaan').textContent = data.namaProyek;
    document.getElementById('rabDimensiLuas').textContent = `Panjang ${data.panjang}m x Lebar ${data.lebar}m = ${data.luas} m²`;

    const tbody = document.getElementById('rabTbodyRincian');
    tbody.innerHTML = `
      <tr>
        <td style="text-align:center;">1</td>
        <td>
          <b>Fabrikasi & Konstruksi Rangka:</b><br>
          • Rangka Utama: ${data.rangkaUtamaNama}<br>
          • Rangka Isian / Kaso: ${data.rangkaIsianNama}<br>
          • Finishing: ${data.finishingCatNama}
        </td>
        <td style="text-align:center;">${data.luas}</td>
        <td style="text-align:center;">m²</td>
        <td style="text-align:right;">${formatRupiah(Math.round((data.biayaMaterial + data.biayaUpah + data.biayaCat + data.profitNominal) / data.luas))}</td>
        <td style="text-align:right;"><b>${formatRupiah(data.hargaPenawaran - data.biayaTransport)}</b></td>
      </tr>
      <tr>
        <td style="text-align:center;">2</td>
        <td>
          <b>Jasa Pengiriman, Setting Lokasi & Pemasangan Dynabolt</b><br>
          <small>Termasuk perakitan lapangan dan pengelasan sambungan siku</small>
        </td>
        <td style="text-align:center;">1</td>
        <td style="text-align:center;">Paket</td>
        <td style="text-align:right;">${formatRupiah(data.biayaTransport)}</td>
        <td style="text-align:right;"><b>${formatRupiah(data.biayaTransport)}</b></td>
      </tr>
    `;

    document.getElementById('rabTotalPenawaran').textContent = formatRupiah(data.hargaPenawaran);
    document.getElementById('rabTerbilangTeks').textContent = angkaTerbilang(data.hargaPenawaran);
    document.getElementById('rabRekeningTeks').textContent = `Pembayaran transfer melalui Rekening: ${state.profil.rekening}`;
    document.getElementById('rabTtdPelanggan').textContent = data.konsumen || 'Pelanggan';
    document.getElementById('rabTtdPemilik').textContent = state.profil.pemilik;

    // Link WhatsApp
    const pesanWa = encodeURIComponent(`*SURAT PENAWARAN HARGA (RAB)*\n` +
      `*${state.profil.namaBengkel}*\n` +
      `-----------------------------------------\n` +
      `No. Penawaran : ${data.noRab || 'RAB-WDD-DRAFT'}\n` +
      `Kepada Yth    : ${data.konsumen}\n` +
      `Pekerjaan     : ${data.namaProyek}\n` +
      `Ukuran / Luas : ${data.panjang}m x ${data.lebar}m (${data.luas} m²)\n` +
      `Spesifikasi   : \n` +
      `• Rangka Utama : ${data.rangkaUtamaNama}\n` +
      `• Rangka Isian : ${data.rangkaIsianNama}\n` +
      `• Atap Penutup : ${data.atapNama}\n` +
      `• Finishing Cat: ${data.finishingCatNama}\n` +
      `-----------------------------------------\n` +
      `*TOTAL PENAWARAN : ${formatRupiah(data.hargaPenawaran)}*\n` +
      `(${formatRupiah(data.hargaPerMeter)} / m²)\n` +
      `-----------------------------------------\n` +
      `Ketentuan:\n` +
      `• Garansi kebocoran atap & konstruksi 6 bulan.\n` +
      `• DP 50% saat kesepakatan, 30% pengiriman, 20% pelunasan pasang.\n\n` +
      `Matur nuwun sanget atas kepercayaannya.\n` +
      `Salam,\n*${state.profil.namaBengkel}* (Bpk. ${state.profil.pemilik})`);

    const noHpBersih = (data.noHp || '').replace(/[^0-9]/g, '');
    const waFormatted = noHpBersih.startsWith('0') ? '62' + noHpBersih.slice(1) : noHpBersih;

    const btnWa = document.getElementById('btnKirimWaSuratRAB');
    if (btnWa) {
      btnWa.href = `https://api.whatsapp.com/send?phone=${waFormatted}&text=${pesanWa}`;
    }

    modal.removeAttribute('hidden');
  }

  function kirimPenawaranLangsungWa() {
    if (!hasilKalkulasiAktif) hitungEstimasiRAB();
    const data = hasilKalkulasiAktif;

    const pesanWa = encodeURIComponent(`Halo Bpk/Ibu ${data.konsumen}, salam dari *${state.profil.namaBengkel}*.\n\n` +
      `Berikut estimasi RAB untuk pekerjaan *${data.namaProyek}*:\n` +
      `• Dimensi: ${data.panjang}m x ${data.lebar}m (${data.luas} m²)\n` +
      `• Rangka: ${data.rangkaUtamaNama}\n` +
      `• Atap: ${data.atapNama}\n` +
      `• Total Penawaran: *${formatRupiah(data.hargaPenawaran)}* (All-in pasang & garansi 6 bulan).\n\n` +
      `Bila berkenan, kami siap survey lokasi untuk ukur presisi. Terima kasih!`);

    const noHpBersih = (data.noHp || '').replace(/[^0-9]/g, '');
    const waFormatted = noHpBersih.startsWith('0') ? '62' + noHpBersih.slice(1) : noHpBersih;

    window.open(`https://api.whatsapp.com/send?phone=${waFormatted}&text=${pesanWa}`, '_blank');
  }

  // --- DAFTAR PROYEK & KONTRAK ORDER ---
  function renderDaftarProyek() {
    const tbody = document.getElementById('tbodyDaftarProyek');
    const filterStatus = document.getElementById('filterStatusProyek');
    const cariInput = document.getElementById('cariProyekInput');

    if (!tbody) return;

    let daftar = state.proyek.slice();

    if (filterStatus && filterStatus.value !== 'semua') {
      daftar = daftar.filter(p => p.status === filterStatus.value);
    }

    if (cariInput && cariInput.value.trim()) {
      const q = cariInput.value.toLowerCase().trim();
      daftar = daftar.filter(p => 
        p.namaProyek.toLowerCase().includes(q) || 
        p.konsumen.toLowerCase().includes(q) ||
        p.noRab.toLowerCase().includes(q)
      );
    }

    if (daftar.length === 0) {
      tbody.innerHTML = '<tr><td colspan="9" style="text-align:center; padding: 24px; color: var(--teks-redup);">Belum ada data proyek yang sesuai.</td></tr>';
      return;
    }

    tbody.innerHTML = daftar.map(p => {
      let badgeClass = 'status-penawaran';
      if (p.status === 'DP Masuk') badgeClass = 'status-dp';
      else if (p.status === 'Pemasangan') badgeClass = 'status-pasang';
      else if (p.status === 'Selesai') badgeClass = 'status-selesai';

      return `
        <tr>
          <td><b>${p.noRab}</b></td>
          <td><b>${p.konsumen}</b><br><small class="teks-redup">${p.noHp || '-'}</small></td>
          <td>${p.namaProyek}<br><small class="teks-redup">${p.panjang}m x ${p.lebar}m (${p.luas} m²)</small></td>
          <td><b class="teks-emas">${formatRupiah(p.hargaPenawaran)}</b></td>
          <td>${formatRupiah(p.hppModal)}</td>
          <td class="teks-hijau">${formatRupiah(p.terbayar || 0)}</td>
          <td class="${p.sisaBayar > 0 ? 'teks-merah' : 'teks-hijau'}"><b>${formatRupiah(p.sisaBayar || 0)}</b></td>
          <td><span class="badge-status ${badgeClass}">${p.status}</span></td>
          <td>
            <button type="button" class="btn-aksi-tabel" onclick="window.tampilRABProyek('${p.id}')">📄 RAB</button>
            <button type="button" class="btn-aksi-tabel" onclick="window.bukaModalBayarProyek('${p.id}')">💳 Bayar</button>
            <button type="button" class="btn-aksi-tabel btn-aksi-hapus" onclick="window.hapusProyek('${p.id}')">🗑️</button>
          </td>
        </tr>
      `;
    }).join('');

    if (filterStatus && !filterStatus.dataset.bound) {
      filterStatus.dataset.bound = 'true';
      filterStatus.addEventListener('change', renderDaftarProyek);
    }
    if (cariInput && !cariInput.dataset.bound) {
      cariInput.dataset.bound = 'true';
      cariInput.addEventListener('input', renderDaftarProyek);
    }
  }

  window.tampilRABProyek = function (id) {
    const item = state.proyek.find(p => p.id === id);
    if (item) bukaSuratPenawaran(item);
  };

  window.bukaModalBayarProyek = function (id) {
    const item = state.proyek.find(p => p.id === id);
    if (!item) return;

    document.getElementById('bayarProyekId').value = item.id;
    document.getElementById('labelBayarProyekNama').textContent = `${item.noRab} — ${item.namaProyek} (${item.konsumen})`;
    document.getElementById('labelBayarNilaiKontrak').textContent = formatRupiah(item.hargaPenawaran);
    document.getElementById('labelBayarSudahMasuk').textContent = formatRupiah(item.terbayar || 0);
    document.getElementById('bayarStatusProyek').value = item.status || 'Penawaran';
    document.getElementById('bayarTambahNominal').value = item.sisaBayar > 0 ? Math.min(item.sisaBayar, Math.round(item.hargaPenawaran * 0.5)) : 0;
    document.getElementById('bayarCatatanKeterangan').value = '';

    document.getElementById('modalBayarProyek').removeAttribute('hidden');
  };

  window.hapusProyek = function (id) {
    if (confirm('Hapus proyek ini dari daftar pesanan?')) {
      state.proyek = state.proyek.filter(p => p.id !== id);
      saveState();
      renderDaftarProyek();
      renderKeuangan();
    }
  };

  // --- MASTER BAHAN BESI & SATUAN BIAYA ---
  function renderMasterBahan() {
    const tbody = document.getElementById('tbodyMasterBahan');
    if (!tbody) return;

    tbody.innerHTML = state.masterBahan.map(b => `
      <tr>
        <td><span class="badge-status status-penawaran">${b.kategori.toUpperCase()}</span></td>
        <td><b>${b.nama}</b></td>
        <td>${b.satuan}</td>
        <td><b>${formatRupiah(b.harga)}</b></td>
        <td><small class="teks-redup">${b.ket || '-'}</small></td>
        <td>
          <button type="button" class="btn-aksi-tabel" onclick="window.editBahan('${b.id}')">✏️ Edit</button>
          <button type="button" class="btn-aksi-tabel btn-aksi-hapus" onclick="window.hapusBahan('${b.id}')">🗑️</button>
        </td>
      </tr>
    `).join('');
  }

  window.editBahan = function (id) {
    const item = state.masterBahan.find(b => b.id === id);
    if (!item) return;

    document.getElementById('formBahanId').value = item.id;
    document.getElementById('formBahanKategori').value = item.kategori;
    document.getElementById('formBahanNama').value = item.nama;
    document.getElementById('formBahanSatuan').value = item.satuan;
    document.getElementById('formBahanHarga').value = item.harga;
    document.getElementById('formBahanKet').value = item.ket || '';

    document.getElementById('judulModalBahan').textContent = 'Edit Bahan Besi Master';
    document.getElementById('modalMasterBahan').removeAttribute('hidden');
  };

  window.hapusBahan = function (id) {
    if (confirm('Hapus bahan ini dari daftar master harga?')) {
      state.masterBahan = state.masterBahan.filter(b => b.id !== id);
      saveState();
      initDropdownBahan();
      renderMasterBahan();
    }
  };

  // --- REKAPITULASI KEUANGAN & LABA RUGI ---
  function renderKeuangan() {
    const totalOmset = state.proyek.reduce((a, c) => a + (Number(c.hargaPenawaran) || 0), 0);
    const totalHpp = state.proyek.reduce((a, c) => a + (Number(c.hppModal) || 0), 0);
    const totalLaba = totalOmset - totalHpp;
    const totalTerbayar = state.proyek.reduce((a, c) => a + (Number(c.terbayar) || 0), 0);
    const totalPiutang = Math.max(0, totalOmset - totalTerbayar);
    const rataMargin = totalOmset > 0 ? Math.round((totalLaba / totalOmset) * 100) : 0;

    document.getElementById('finTotalOmset').textContent = formatRupiah(totalOmset);
    document.getElementById('finJumlahProyek').textContent = `${state.proyek.length} proyek terdaftar`;
    document.getElementById('finTotalHpp').textContent = formatRupiah(totalHpp);
    document.getElementById('finTotalLaba').textContent = formatRupiah(totalLaba);
    document.getElementById('finRataMargin').textContent = `Rata-rata margin: ${rataMargin}%`;
    document.getElementById('finTotalPiutang').textContent = formatRupiah(totalPiutang);

    const tbody = document.getElementById('tbodyRincianLaba');
    if (!tbody) return;

    if (state.proyek.length === 0) {
      tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding: 24px; color: var(--teks-redup);">Belum ada proyek yang tercatat.</td></tr>';
      return;
    }

    tbody.innerHTML = state.proyek.map(p => {
      const labaProyek = (p.hargaPenawaran || 0) - (p.hppModal || 0);
      const margin = p.hargaPenawaran > 0 ? Math.round((labaProyek / p.hargaPenawaran) * 100) : 0;
      const lunas = (p.sisaBayar || 0) <= 0;

      return `
        <tr>
          <td><b>${p.noRab}</b></td>
          <td><b>${p.namaProyek}</b></td>
          <td>${p.konsumen}</td>
          <td><b class="teks-emas">${formatRupiah(p.hargaPenawaran)}</b></td>
          <td>${formatRupiah(p.hppModal)}</td>
          <td class="teks-hijau"><b>+${formatRupiah(labaProyek)}</b></td>
          <td><b>${margin}%</b></td>
          <td><span class="badge-status ${lunas ? 'status-selesai' : 'status-dp'}">${lunas ? 'Lunas' : 'Sisa ' + formatRupiah(p.sisaBayar)}</span></td>
        </tr>
      `;
    }).join('');

    const btnCsvKeuangan = document.getElementById('btnEksporCsvKeuangan');
    if (btnCsvKeuangan && !btnCsvKeuangan.dataset.bound) {
      btnCsvKeuangan.dataset.bound = 'true';
      btnCsvKeuangan.addEventListener('click', eksporCsvKeuangan);
    }
  }

  function eksporCsvKeuangan() {
    let csv = 'No RAB,Nama Proyek,Pelanggan,Ukuran (m2),Nilai Kontrak,HPP Modal,Laba Kotor,Margin %,Terbayar,Sisa Piutang,Status\n';
    state.proyek.forEach(p => {
      const laba = p.hargaPenawaran - p.hppModal;
      const margin = p.hargaPenawaran > 0 ? Math.round((laba / p.hargaPenawaran) * 100) : 0;
      csv += `"${p.noRab}","${p.namaProyek}","${p.konsumen}",${p.luas},${p.hargaPenawaran},${p.hppModal},${laba},${margin},${p.terbayar || 0},${p.sisaBayar || 0},"${p.status}"\n`;
    });
    unduhBerkasTeks(`rekap_keuangan_bengkel_las_widodo_${getTanggalHariIniISO()}.csv`, csv);
  }

  // --- MODALS HANDLERS ---
  function initModals() {
    // Modal RAB
    const modalRAB = document.getElementById('modalSuratRAB');
    const btnTutupRAB = document.getElementById('btnTutupModalRAB');
    const btnTutupRABKaki = document.getElementById('btnTutupRABKaki');
    const btnCetakRAB = document.getElementById('btnCetakSuratRAB');

    const tutupRAB = () => modalRAB.setAttribute('hidden', 'true');
    if (btnTutupRAB) btnTutupRAB.addEventListener('click', tutupRAB);
    if (btnTutupRABKaki) btnTutupRABKaki.addEventListener('click', tutupRAB);
    if (btnCetakRAB) btnCetakRAB.addEventListener('click', () => window.print());

    // Modal Bayar Proyek
    const modalBayar = document.getElementById('modalBayarProyek');
    const btnTutupBayar = document.getElementById('btnTutupModalBayarProyek');
    const btnBatalBayar = document.getElementById('btnBatalBayarProyek');
    const formBayar = document.getElementById('formBayarProyek');

    const tutupBayar = () => modalBayar.setAttribute('hidden', 'true');
    if (btnTutupBayar) btnTutupBayar.addEventListener('click', tutupBayar);
    if (btnBatalBayar) btnBatalBayar.addEventListener('click', tutupBayar);

    if (formBayar) {
      formBayar.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('bayarProyekId').value;
        const status = document.getElementById('bayarStatusProyek').value;
        const tambahBayar = Number(document.getElementById('bayarTambahNominal').value) || 0;

        const p = state.proyek.find(item => item.id === id);
        if (p) {
          p.status = status;
          p.terbayar = (p.terbayar || 0) + tambahBayar;
          p.sisaBayar = Math.max(0, p.hargaPenawaran - p.terbayar);
          if (p.sisaBayar === 0 && status !== 'Selesai') {
            p.status = 'Selesai';
          }
          saveState();
          tutupBayar();
          renderDaftarProyek();
          renderKeuangan();
          alert('✅ Status dan pembayaran proyek berhasil diperbarui!');
        }
      });
    }

    // Modal Master Bahan
    const modalBahan = document.getElementById('modalMasterBahan');
    const btnTambahBahan = document.getElementById('btnTambahBahanBaru');
    const btnTutupBahan = document.getElementById('btnTutupModalBahan');
    const btnBatalBahan = document.getElementById('btnBatalBahan');
    const formBahan = document.getElementById('formMasterBahan');

    if (btnTambahBahan) {
      btnTambahBahan.addEventListener('click', () => {
        formBahan.reset();
        document.getElementById('formBahanId').value = '';
        document.getElementById('judulModalBahan').textContent = 'Tambah Bahan Besi Master Baru';
        modalBahan.removeAttribute('hidden');
      });
    }

    const tutupBahan = () => modalBahan.setAttribute('hidden', 'true');
    if (btnTutupBahan) btnTutupBahan.addEventListener('click', tutupBahan);
    if (btnBatalBahan) btnBatalBahan.addEventListener('click', tutupBahan);

    if (formBahan) {
      formBahan.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('formBahanId').value;
        const kat = document.getElementById('formBahanKategori').value;
        const nama = document.getElementById('formBahanNama').value.trim();
        const satuan = document.getElementById('formBahanSatuan').value.trim();
        const harga = Number(document.getElementById('formBahanHarga').value) || 0;
        const ket = document.getElementById('formBahanKet').value.trim();

        if (id) {
          const item = state.masterBahan.find(b => b.id === id);
          if (item) {
            item.kategori = kat;
            item.nama = nama;
            item.satuan = satuan;
            item.harga = harga;
            item.ket = ket;
          }
        } else {
          state.masterBahan.push({
            id: 'mat-' + Date.now(),
            kategori: kat,
            nama: nama,
            satuan: satuan,
            harga: harga,
            ket: ket
          });
        }

        saveState();
        tutupBahan();
        initDropdownBahan();
        renderMasterBahan();
        alert('✅ Master harga bahan berhasil disimpan!');
      });
    }
  }

  // --- PROFIL BENGKEL & BACKUP RESTORE ---
  function initPengaturan() {
    const form = document.getElementById('formProfilBengkel');
    if (!form) return;

    document.getElementById('setNamaBengkel').value = state.profil.namaBengkel;
    document.getElementById('setPemilik').value = state.profil.pemilik;
    document.getElementById('setNoHp').value = state.profil.noHp;
    document.getElementById('setAlamat').value = state.profil.alamat;
    document.getElementById('setRekening').value = state.profil.rekening;
    document.getElementById('setCatatanGaransi').value = state.profil.garansi;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      state.profil.namaBengkel = document.getElementById('setNamaBengkel').value.trim();
      state.profil.pemilik = document.getElementById('setPemilik').value.trim();
      state.profil.noHp = document.getElementById('setNoHp').value.trim();
      state.profil.alamat = document.getElementById('setAlamat').value.trim();
      state.profil.rekening = document.getElementById('setRekening').value.trim();
      state.profil.garansi = document.getElementById('setCatatanGaransi').value.trim();

      saveState();
      alert('✅ Profil Bengkel Las Widodo berhasil disimpan!');
    });
  }

  function initBackupRestore() {
    const btnBackup = document.getElementById('btnUnduhBackupJson');
    const inputRestore = document.getElementById('inputPulihkanJson');
    const btnCsvProyek = document.getElementById('btnEksporProyekCsv');
    const btnResetDemo = document.getElementById('btnResetDemoData');

    if (btnBackup) {
      btnBackup.addEventListener('click', () => {
        const jsonStr = JSON.stringify(state, null, 2);
        unduhBerkasTeks(`estimate_bengkel_las_widodo_${getTanggalHariIniISO()}.json`, jsonStr);
      });
    }

    if (inputRestore) {
      inputRestore.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const data = JSON.parse(event.target.result);
            if (!data.masterBahan || !data.proyek) {
              throw new Error('Format cadangan berkas tidak valid.');
            }
            state = data;
            saveState();
            alert('✅ Data berhasil dipulihkan!');
            location.reload();
          } catch (err) {
            alert('Gagal membaca berkas cadangan: ' + err.message);
          }
        };
        reader.readAsText(file);
      });
    }

    if (btnCsvProyek) {
      btnCsvProyek.addEventListener('click', () => {
        let csv = 'No RAB,Nama Proyek,Pelanggan,WhatsApp,Alamat,Jenis,Panjang,Lebar,Luas (m2),Rangka Utama,Rangka Isian,Atap,HPP Modal,Penawaran,Terbayar,Sisa Tagihan,Status,Tanggal\n';
        state.proyek.forEach(p => {
          csv += `"${p.noRab}","${p.namaProyek}","${p.konsumen}","${p.noHp || '-'}","${p.alamat || '-'}",${p.jenis},${p.panjang},${p.lebar},${p.luas},"${p.rangkaUtamaNama}","${p.rangkaIsianNama}","${p.atapNama}",${p.hppModal},${p.hargaPenawaran},${p.terbayar || 0},${p.sisaBayar || 0},"${p.status}","${p.tanggal}"\n`;
        });
        unduhBerkasTeks(`daftar_proyek_bengkel_las_${getTanggalHariIniISO()}.csv`, csv);
      });
    }

    if (btnResetDemo) {
      btnResetDemo.addEventListener('click', () => {
        if (confirm('Atur ulang seluruh data ke contoh demo asli Bengkel Las Widodo?')) {
          localStorage.removeItem(STORAGE_KEY);
          location.reload();
        }
      });
    }
  }

  function unduhBerkasTeks(namaBerkas, isiTeks) {
    const blob = new Blob([isiTeks], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = namaBerkas;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

})();
