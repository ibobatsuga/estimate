/**
 * EstiMate — Bengkel Las Widodo
 * Enterprise UI Redesign (Pakun Gallery Design System)
 * Versi: 2026112102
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
      alamat: 'Jl. Raya Sentra Konstruksi No. 45, Sleman, Yogyakarta',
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
        noRab: 'SANDPSID010825',
        namaProyek: 'Kanopi Minimalis Alderon Twinwall',
        konsumen: 'Nolan Donin',
        noHp: '081398765432',
        email: 'nolan.donin@example.com',
        alamat: 'Jl. Danau Tamblingan No. 14, Sanur',
        jenis: 'Kanopi',
        panjang: 6.0,
        lebar: 3.5,
        luas: 21.0,
        rangkaUtamaNama: 'Hollow Galvanis 40x60 t:1.6mm',
        rangkaIsianNama: 'Hollow Galvanis 40x40 t:1.4mm',
        atapNama: 'Atap Alderon Twinwall 10mm',
        finishingCatNama: 'Cat Duco Semprot + Epoxy Primer',
        biayaMaterial: 4520000,
        biayaKonsumabel: 330000,
        biayaCat: 450000,
        biayaUpah: 1400000,
        biayaTransport: 250000,
        hppModal: 6950000,
        marginPersen: 35,
        profitNominal: 2500000,
        hargaPenawaran: 145000000,
        hargaPerMeter: 6904761,
        terbayar: 75000000,
        sisaBayar: 70000000,
        status: 'DP Masuk',
        tanggalMulai: '08 August 2026',
        deadline: '13 November 2026',
        hariSisa: 95,
        tanggal: '2026-11-18'
      },
      {
        id: 'proy-2',
        noRab: 'CANDPSID170725',
        namaProyek: 'Pagar Dorong Sand Beach Bar',
        konsumen: 'Cassandra Summer',
        noHp: '085712349876',
        email: 'cassandrasummer@example.com',
        alamat: 'Jl. Pantai Kuta No. 88, Badung',
        jenis: 'Pagar',
        panjang: 8.5,
        lebar: 2.2,
        luas: 18.7,
        rangkaUtamaNama: 'Hollow Galvanis 50x100 t:1.6mm',
        rangkaIsianNama: 'Hollow Galvanis 40x40 t:1.4mm',
        atapNama: 'Tanpa Atap (Pagar / Teralis / Railing)',
        finishingCatNama: 'Powder Coating Oven',
        biayaMaterial: 5400000,
        biayaKonsumabel: 680000,
        biayaCat: 950000,
        biayaUpah: 2800000,
        biayaTransport: 450000,
        hppModal: 10280000,
        marginPersen: 40,
        profitNominal: 4120000,
        hargaPenawaran: 1025000000,
        hargaPerMeter: 54812834,
        terbayar: 550000000,
        sisaBayar: 475000000,
        status: 'Pemasangan',
        tanggalMulai: '20 July 2026',
        deadline: '16 January 2027',
        hariSisa: 199,
        tanggal: '2026-11-19'
      },
      {
        id: 'proy-3',
        noRab: 'MGWID240625',
        namaProyek: 'Railing Balkon & Mezanin Pakun',
        konsumen: 'Pakun Gallery',
        noHp: '082155667788',
        email: 'hello@pakungallery.com',
        alamat: 'Jl. Mengwitani No. 14, Badung, Bali',
        jenis: 'Railing',
        panjang: 12.0,
        lebar: 1.2,
        luas: 14.4,
        rangkaUtamaNama: 'Hollow Galvanis 40x60 t:1.6mm',
        rangkaIsianNama: 'Hollow Galvanis 20x40 t:1.4mm',
        atapNama: 'Tanpa Atap (Pagar / Teralis / Railing)',
        finishingCatNama: 'Cat Duco Semprot + Epoxy Primer',
        biayaMaterial: 2800000,
        biayaKonsumabel: 350000,
        biayaCat: 420000,
        biayaUpah: 1200000,
        biayaTransport: 300000,
        hppModal: 5070000,
        marginPersen: 45,
        profitNominal: 2280000,
        hargaPenawaran: 279000000,
        hargaPerMeter: 19375000,
        terbayar: 279000000,
        sisaBayar: 0,
        status: 'Selesai',
        tanggalMulai: '25 June 2026',
        deadline: '25 August 2026',
        hariSisa: 14,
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
    return 'Rp ' + Math.round(val).toLocaleString('id-ID') + ',00';
  }

  function formatRupiahRingkas(angka) {
    const val = Number(angka) || 0;
    if (val >= 1000000000) {
      return 'Rp' + (val / 1000000000).toFixed(1).replace(/\.0$/, '') + 'M';
    } else if (val >= 1000000) {
      return 'Rp' + (val / 1000000).toFixed(1).replace(/\.0$/, '') + ' Jt';
    }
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
    } else {
      hasil = angkaTerbilang(Math.floor(nilai / 1000000000)) + ' Miliar' + angkaTerbilang(nilai % 1000000000);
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

  // --- NAVIGASI TAB & BREADCRUMB ---
  function initNavigasi() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.halaman');
    const crumbJudul = document.getElementById('crumbAktifJudul');

    const switchTab = (targetId) => {
      navItems.forEach(n => n.classList.remove('aktif'));
      sections.forEach(s => s.classList.remove('aktif'));

      const activeNav = document.querySelector(`.nav-item[data-target="${targetId}"]`);
      if (activeNav) activeNav.classList.add('aktif');

      const targetEl = document.getElementById(targetId);
      if (targetEl) targetEl.classList.add('aktif');

      // Update Breadcrumb Text
      if (crumbJudul) {
        if (targetId === 'hal-proyek') crumbJudul.textContent = 'Project Management';
        else if (targetId === 'hal-kalkulator') crumbJudul.textContent = 'Create New Offer';
        else if (targetId === 'hal-keuangan') crumbJudul.textContent = 'Laba Rugi Proyek';
        else if (targetId === 'hal-katalog') crumbJudul.textContent = 'Harga Bahan Besi';
        else if (targetId === 'hal-pengaturan') crumbJudul.textContent = 'Profil & Backup';
      }

      if (targetId === 'hal-proyek') renderDaftarProyek();
      if (targetId === 'hal-kalkulator') hitungEstimasiRAB();
      if (targetId === 'hal-katalog') renderMasterBahan();
      if (targetId === 'hal-keuangan') renderKeuangan();

      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    navItems.forEach(item => {
      item.addEventListener('click', () => {
        const targetId = item.getAttribute('data-target');
        switchTab(targetId);
      });
    });

    // Tombol Pintas Create Offer
    const btnHeaderCreate = document.getElementById('btnHeaderCreateOffer');
    const btnHeroCreate = document.getElementById('btnHeroCreateOffer');
    const btnBukaKalkulatorBaru = document.getElementById('btnBukaKalkulatorBaru');
    const btnKembali = document.getElementById('btnKembaliKeProyek');

    if (btnHeaderCreate) btnHeaderCreate.addEventListener('click', () => switchTab('hal-kalkulator'));
    if (btnHeroCreate) btnHeroCreate.addEventListener('click', () => switchTab('hal-kalkulator'));
    if (btnBukaKalkulatorBaru) btnBukaKalkulatorBaru.addEventListener('click', () => switchTab('hal-kalkulator'));
    if (btnKembali) btnKembali.addEventListener('click', () => switchTab('hal-proyek'));

    // Stepper item clicks
    const stepperItems = document.querySelectorAll('.stepper-item');
    stepperItems.forEach(step => {
      step.addEventListener('click', () => {
        stepperItems.forEach(s => s.classList.remove('aktif'));
        step.classList.add('aktif');
      });
    });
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

  // --- KALKULATOR LOGIKA FABRIKASI & COST BREAKDOWN (Image 2) ---
  function initKalkulator() {
    const inputs = [
      'calcPanjang', 'calcLebar', 'calcRangkaUtama', 'calcRangkaIsian',
      'calcJenisAtap', 'calcFinishingCat', 'calcHariKerja', 'calcJumlahTukang',
      'calcBiayaTransport', 'calcMarginPersen', 'calcJenisPekerjaan',
      'calcNamaProyek', 'calcKonsumen', 'calcNoHp', 'calcAlamatProyek'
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

    // Tombol Tambah Item Mock
    const btnAddA = document.getElementById('btnAddItemA');
    const btnAddB = document.getElementById('btnAddItemB');
    const btnAddGrp = document.getElementById('btnAddGroup');

    if (btnAddA) {
      btnAddA.addEventListener('click', () => {
        const item = prompt('Nama item tambahan untuk Material Besi & Atap:', 'Plat Strip 3cm x 3mm');
        if (item) {
          alert(`Item "${item}" ditambahkan ke rincian material.`);
        }
      });
    }
    if (btnAddB) {
      btnAddB.addEventListener('click', () => {
        const item = prompt('Nama item tambahan untuk Upah & Finishing:', 'Sewa Scaffolding / Steger');
        if (item) {
          alert(`Item "${item}" ditambahkan ke rincian jasa & logistik.`);
        }
      });
    }
    if (btnAddGrp) {
      btnAddGrp.addEventListener('click', () => {
        const grp = prompt('Nama Grup Rincian Baru:', 'C. PEKERJAAN TAMBAHAN (ADDITIONAL WORKS)');
        if (grp) {
          alert(`Grup "${grp}" berhasil disiapkan.`);
        }
      });
    }

    // Hitung pertama kali saat load
    hitungEstimasiRAB();
  }

  function hitungEstimasiRAB() {
    const elPanjang = document.getElementById('calcPanjang');
    const elLebar = document.getElementById('calcLebar');
    if (!elPanjang || !elLebar) return;

    const P = Math.max(0.1, parseFloat(elPanjang.value) || 6.0);
    const L = Math.max(0.1, parseFloat(elLebar.value) || 3.5);
    const luas = Number((P * L).toFixed(2));
    
    const displayLuas = document.getElementById('displayLuas');
    if (displayLuas) displayLuas.textContent = `${luas.toFixed(2)} m²`;

    const jenisPekerjaan = document.getElementById('calcJenisPekerjaan') ? document.getElementById('calcJenisPekerjaan').value : 'Kanopi';
    const rangkaUtamaId = document.getElementById('calcRangkaUtama') ? document.getElementById('calcRangkaUtama').value : 'mat-1';
    const rangkaIsianId = document.getElementById('calcRangkaIsian') ? document.getElementById('calcRangkaIsian').value : 'mat-4';
    const jenisAtapId = document.getElementById('calcJenisAtap') ? document.getElementById('calcJenisAtap').value : 'mat-9';
    const finishingCatTipe = document.getElementById('calcFinishingCat') ? document.getElementById('calcFinishingCat').value : 'duco';

    const hariKerja = parseInt(document.getElementById('calcHariKerja')?.value, 10) || 4;
    const jumlahTukang = parseInt(document.getElementById('calcJumlahTukang')?.value, 10) || 2;
    const biayaTransport = parseFloat(document.getElementById('calcBiayaTransport')?.value) || 250000;
    const marginPersen = parseFloat(document.getElementById('calcMarginPersen')?.value) || 30;

    const dataRangkaUtama = state.masterBahan.find(b => b.id === rangkaUtamaId) || state.masterBahan[0];
    const dataRangkaIsian = state.masterBahan.find(b => b.id === rangkaIsianId) || state.masterBahan[3];
    const dataAtap = state.masterBahan.find(b => b.id === jenisAtapId) || state.masterBahan[8];

    // Logika Pemotongan Batang 6 Meter:
    let meterTiang = 6;
    if (luas > 18) meterTiang = 9;
    if (luas > 30) meterTiang = 12;
    if (jenisPekerjaan === 'Pagar' || jenisPekerjaan === 'Teralis') meterTiang = 2;

    const totalMeterUtama = (2 * (P + L)) + meterTiang;
    const batangUtama = Math.ceil((totalMeterUtama * 1.08) / 6);
    const biayaRangkaUtama = batangUtama * dataRangkaUtama.harga;

    // Rangka Isian: Kaso per 85cm atau pagar per 12cm
    let jarakKaso = 0.85;
    if (jenisPekerjaan === 'Pagar' || jenisPekerjaan === 'Teralis' || jenisPekerjaan === 'Railing') {
      jarakKaso = 0.12;
    }
    const jumlahKaso = Math.ceil(P / jarakKaso) + 1;
    const totalMeterIsian = jumlahKaso * L;
    const batangIsian = Math.ceil((totalMeterIsian * 1.08) / 6);
    const biayaRangkaIsian = batangIsian * dataRangkaIsian.harga;

    // Atap
    let biayaAtap = 0;
    let luasAtapEfektif = 0;
    if (dataAtap.harga > 0) {
      luasAtapEfektif = Number((luas * 1.05).toFixed(2));
      biayaAtap = luasAtapEfektif * dataAtap.harga;
    }

    // Konsumabel
    const biayaKonsumabel = Math.max(150000, Math.round(luas * 18000));

    // Cat & Finishing
    let biayaCat = 250000;
    if (finishingCatTipe === 'duco') biayaCat = Math.max(350000, Math.round(luas * 25000));
    else if (finishingCatTipe === 'powder') biayaCat = Math.max(600000, Math.round(luas * 50000));
    else if (finishingCatTipe === 'tanpa') biayaCat = 100000;

    // Upah Tukang
    const upahPerHariTim = 150000 + ((jumlahTukang - 1) * 100000);
    const totalBiayaUpah = hariKerja * upahPerHariTim;

    // TOTALS PER GROUP
    const groupTotalA = biayaRangkaUtama + biayaRangkaIsian + biayaAtap + biayaKonsumabel;
    const groupTotalB = biayaCat + totalBiayaUpah + biayaTransport;

    const totalHpp = groupTotalA + groupTotalB;
    const profitNominal = Math.round(totalHpp * (marginPersen / 100));
    const hargaPenawaran = Math.round((totalHpp + profitNominal) / 10000) * 10000;
    const hargaPerMeter = Math.round(hargaPenawaran / luas);

    // RENDER GROUP A (Image 2 Format)
    const tbodyA = document.getElementById('tbodyCostGroupA');
    if (tbodyA) {
      tbodyA.innerHTML = `
        <tr>
          <td><span class="handle-drag-icon">⋮⋮</span></td>
          <td><input type="text" class="input-breakdown-cell" value="${dataRangkaUtama.nama}" readonly></td>
          <td><input type="text" class="input-breakdown-cell input-readonly-look" value="${batangUtama},00"></td>
          <td><span style="font-weight: 600; color: #64748b;">btg 6m</span></td>
          <td><input type="text" class="input-breakdown-cell input-readonly-look" value="${formatRupiah(dataRangkaUtama.harga)}"></td>
          <td><input type="text" class="input-breakdown-cell input-readonly-look" value="${formatRupiah(biayaRangkaUtama)}"></td>
          <td style="text-align: center;"><button type="button" class="btn-trash-item" title="Hapus">🗑️</button></td>
        </tr>
        <tr>
          <td><span class="handle-drag-icon">⋮⋮</span></td>
          <td><input type="text" class="input-breakdown-cell" value="${dataRangkaIsian.nama}" readonly></td>
          <td><input type="text" class="input-breakdown-cell input-readonly-look" value="${batangIsian},00"></td>
          <td><span style="font-weight: 600; color: #64748b;">btg 6m</span></td>
          <td><input type="text" class="input-breakdown-cell input-readonly-look" value="${formatRupiah(dataRangkaIsian.harga)}"></td>
          <td><input type="text" class="input-breakdown-cell input-readonly-look" value="${formatRupiah(biayaRangkaIsian)}"></td>
          <td style="text-align: center;"><button type="button" class="btn-trash-item" title="Hapus">🗑️</button></td>
        </tr>
        ${dataAtap.harga > 0 ? `
        <tr>
          <td><span class="handle-drag-icon">⋮⋮</span></td>
          <td><input type="text" class="input-breakdown-cell" value="${dataAtap.nama}" readonly></td>
          <td><input type="text" class="input-breakdown-cell input-readonly-look" value="${luasAtapEfektif}"></td>
          <td><span style="font-weight: 600; color: #64748b;">m²</span></td>
          <td><input type="text" class="input-breakdown-cell input-readonly-look" value="${formatRupiah(dataAtap.harga)}"></td>
          <td><input type="text" class="input-breakdown-cell input-readonly-look" value="${formatRupiah(biayaAtap)}"></td>
          <td style="text-align: center;"><button type="button" class="btn-trash-item" title="Hapus">🗑️</button></td>
        </tr>` : ''}
        <tr>
          <td><span class="handle-drag-icon">⋮⋮</span></td>
          <td><input type="text" class="input-breakdown-cell" value="Paket Kawat Las, Gerinda, Baut Roofing & Sealant" readonly></td>
          <td><input type="text" class="input-breakdown-cell input-readonly-look" value="1,00"></td>
          <td><span style="font-weight: 600; color: #64748b;">Ls</span></td>
          <td><input type="text" class="input-breakdown-cell input-readonly-look" value="${formatRupiah(biayaKonsumabel)}"></td>
          <td><input type="text" class="input-breakdown-cell input-readonly-look" value="${formatRupiah(biayaKonsumabel)}"></td>
          <td style="text-align: center;"><button type="button" class="btn-trash-item" title="Hapus">🗑️</button></td>
        </tr>
      `;
    }

    const dispGroupA = document.getElementById('displayGroupTotalA');
    if (dispGroupA) dispGroupA.textContent = formatRupiah(groupTotalA);

    // RENDER GROUP B (Finishing & Upah)
    const tbodyB = document.getElementById('tbodyCostGroupB');
    if (tbodyB) {
      tbodyB.innerHTML = `
        <tr>
          <td><span class="handle-drag-icon">⋮⋮</span></td>
          <td><input type="text" class="input-breakdown-cell" value="Finishing: ${finishingCatTipe === 'duco' ? 'Cat Duco Semprot + Epoxy Primer' : (finishingCatTipe === 'powder' ? 'Powder Coating Oven' : 'Zinc Chromate')}" readonly></td>
          <td><input type="text" class="input-breakdown-cell input-readonly-look" value="1,00"></td>
          <td><span style="font-weight: 600; color: #64748b;">Ls</span></td>
          <td><input type="text" class="input-breakdown-cell input-readonly-look" value="${formatRupiah(biayaCat)}"></td>
          <td><input type="text" class="input-breakdown-cell input-readonly-look" value="${formatRupiah(biayaCat)}"></td>
          <td style="text-align: center;"><button type="button" class="btn-trash-item" title="Hapus">🗑️</button></td>
        </tr>
        <tr>
          <td><span class="handle-drag-icon">⋮⋮</span></td>
          <td><input type="text" class="input-breakdown-cell" value="Upah Tenaga Ahli Las & Kenek (${jumlahTukang} Orang)" readonly></td>
          <td><input type="text" class="input-breakdown-cell input-readonly-look" value="${hariKerja},00"></td>
          <td><span style="font-weight: 600; color: #64748b;">Hari</span></td>
          <td><input type="text" class="input-breakdown-cell input-readonly-look" value="${formatRupiah(upahPerHariTim)}"></td>
          <td><input type="text" class="input-breakdown-cell input-readonly-look" value="${formatRupiah(totalBiayaUpah)}"></td>
          <td style="text-align: center;"><button type="button" class="btn-trash-item" title="Hapus">🗑️</button></td>
        </tr>
        <tr>
          <td><span class="handle-drag-icon">⋮⋮</span></td>
          <td><input type="text" class="input-breakdown-cell" value="Transportasi Material & Pasang Dynabolt Lapangan" readonly></td>
          <td><input type="text" class="input-breakdown-cell input-readonly-look" value="1,00"></td>
          <td><span style="font-weight: 600; color: #64748b;">Ls</span></td>
          <td><input type="text" class="input-breakdown-cell input-readonly-look" value="${formatRupiah(biayaTransport)}"></td>
          <td><input type="text" class="input-breakdown-cell input-readonly-look" value="${formatRupiah(biayaTransport)}"></td>
          <td style="text-align: center;"><button type="button" class="btn-trash-item" title="Hapus">🗑️</button></td>
        </tr>
      `;
    }

    const dispGroupB = document.getElementById('displayGroupTotalB');
    if (dispGroupB) dispGroupB.textContent = formatRupiah(groupTotalB);

    // List Ringkasan Potongan
    const listMaterialEl = document.getElementById('listKebutuhanMaterial');
    if (listMaterialEl) {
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
          <span>Sisa Batang Besi:</span>
          <b style="color: #64748b;">~${Math.round((batangUtama * 6) - totalMeterUtama)}m (Utama) & ~${Math.round((batangIsian * 6) - totalMeterIsian)}m (Isian)</b>
        </li>
      `;
    }

    // Render Bottom Financial Summary
    const elHpp = document.getElementById('resTotalHpp');
    const elProfit = document.getElementById('resProfitNominal');
    const elPenawaran = document.getElementById('resHargaPenawaran');
    const elPerMeter = document.getElementById('resHargaPerMeter');

    if (elHpp) elHpp.textContent = formatRupiah(totalHpp);
    if (elProfit) elProfit.textContent = `+${formatRupiah(profitNominal)}`;
    if (elPenawaran) elPenawaran.textContent = formatRupiah(hargaPenawaran);
    if (elPerMeter) elPerMeter.textContent = `${formatRupiah(hargaPerMeter)} / m²`;

    hasilKalkulasiAktif = {
      namaProyek: document.getElementById('calcNamaProyek')?.value.trim() || 'Pekerjaan Las',
      konsumen: document.getElementById('calcKonsumen')?.value.trim() || 'Pelanggan',
      noHp: document.getElementById('calcNoHp')?.value.trim() || '',
      alamat: document.getElementById('calcAlamatProyek')?.value.trim() || '-',
      jenis: jenisPekerjaan,
      panjang: P,
      lebar: L,
      luas: luas,
      batangUtama: batangUtama,
      batangIsian: batangIsian,
      luasAtapEfektif: luasAtapEfektif,
      rangkaUtamaNama: dataRangkaUtama.nama,
      rangkaIsianNama: dataRangkaIsian.nama,
      atapNama: dataAtap.nama,
      finishingCatNama: finishingCatTipe === 'duco' ? 'Cat Duco Semprot + Epoxy Primer' : (finishingCatTipe === 'powder' ? 'Powder Coating Oven' : 'Cat Zinc Chromate Anti Karat'),
      biayaRangkaUtama: biayaRangkaUtama,
      biayaRangkaIsian: biayaRangkaIsian,
      biayaAtap: biayaAtap,
      biayaKonsumabel: biayaKonsumabel,
      biayaCat: biayaCat,
      biayaUpah: totalBiayaUpah,
      biayaTransport: biayaTransport,
      groupTotalA: groupTotalA,
      groupTotalB: groupTotalB,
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
      status: 'Penawaran',
      tanggalMulai: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      deadline: '14 Hari sejak penawaran',
      hariSisa: 14
    });

    state.proyek.unshift(proyekBaru);
    saveState();
    renderDaftarProyek();
    renderKeuangan();

    alert(`✅ Proyek "${proyekBaru.namaProyek}" berhasil disimpan sebagai draft!\nNo. Penawaran: ${noRabBaru}\nTotal Nilai: ${formatRupiah(proyekBaru.hargaPenawaran)}`);
  }

  // --- PREVIEW INVOICE / SURAT PENAWARAN (Image 3) ---
  function bukaSuratPenawaran(data) {
    const modal = document.getElementById('modalSuratRAB');
    if (!modal) return;

    // Header & Info
    const elNomor = document.getElementById('rabNomorSurat');
    const elBilledByName = document.getElementById('docBilledByName');
    const elBilledByEmail = document.getElementById('docBilledByEmail');
    const elAlamatBengkel = document.getElementById('rabAlamatBengkel');
    const elBilledByPhone = document.getElementById('docBilledByPhone');

    const elKlienNama = document.getElementById('rabNamaPelanggan');
    const elKlienPhone = document.getElementById('docBilledToPhone');
    const elKlienAlamat = document.getElementById('rabLokasiPekerjaan');
    const elTanggal = document.getElementById('rabTanggalSurat');

    const elJudul = document.getElementById('rabJudulPekerjaan');
    const elDimensi = document.getElementById('rabDimensiLuas');

    if (elNomor) elNomor.textContent = `#${data.noRab || 'PTCAW-24925'}`;
    if (elBilledByName) elBilledByName.textContent = state.profil.namaBengkel;
    if (elBilledByEmail) elBilledByEmail.textContent = 'widodo.las@bengkel.com';
    if (elAlamatBengkel) elAlamatBengkel.textContent = state.profil.alamat;
    if (elBilledByPhone) elBilledByPhone.textContent = `WA: ${state.profil.noHp}`;

    if (elKlienNama) elKlienNama.textContent = data.konsumen || 'Pelanggan Terhormat';
    if (elKlienPhone) elKlienPhone.textContent = data.noHp || '-';
    if (elKlienAlamat) elKlienAlamat.textContent = data.alamat || '-';
    if (elTanggal) elTanggal.textContent = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

    if (elJudul) elJudul.textContent = data.namaProyek;
    if (elDimensi) elDimensi.textContent = `Panjang ${data.panjang}m x Lebar ${data.lebar}m = ${data.luas} m²`;

    // Tabel Uraian Sesuai Format Image 3
    const tbody = document.getElementById('rabTbodyRincian');
    if (tbody) {
      tbody.innerHTML = `
        <tr>
          <td><b>Rangka Utama & Tiang Konstruksi (${data.rangkaUtamaNama})</b><br><small style="color: #64748b;">Pemotongan & Pengelasan Batang 6 Meter</small></td>
          <td style="text-align: center;">${data.batangUtama || 4} btg</td>
          <td style="text-align: right;">${formatRupiah(data.biayaRangkaUtama / (data.batangUtama || 1))}</td>
          <td style="text-align: right;"><b>${formatRupiah(data.biayaRangkaUtama)}</b></td>
        </tr>
        <tr>
          <td><b>Rangka Isian / Kaso (${data.rangkaIsianNama})</b><br><small style="color: #64748b;">Perakitan Kisi Jari-Jari & Sambungan Las</small></td>
          <td style="text-align: center;">${data.batangIsian || 5} btg</td>
          <td style="text-align: right;">${formatRupiah(data.biayaRangkaIsian / (data.batangIsian || 1))}</td>
          <td style="text-align: right;"><b>${formatRupiah(data.biayaRangkaIsian)}</b></td>
        </tr>
        ${data.biayaAtap > 0 ? `
        <tr>
          <td><b>Pemasangan Atap Penutup (${data.atapNama})</b><br><small style="color: #64748b;">Penyekrupan Baut Roofing & Sealant Anti Bocor</small></td>
          <td style="text-align: center;">${data.luasAtapEfektif || data.luas} m²</td>
          <td style="text-align: right;">${formatRupiah(data.biayaAtap / (data.luasAtapEfektif || 1))}</td>
          <td style="text-align: right;"><b>${formatRupiah(data.biayaAtap)}</b></td>
        </tr>` : ''}
        <tr>
          <td><b>Finishing Cat Dasar Epoxy Primer & Topcoat</b><br><small style="color: #64748b;">${data.finishingCatNama}</small></td>
          <td style="text-align: center;">1 Ls</td>
          <td style="text-align: right;">${formatRupiah(data.biayaCat)}</td>
          <td style="text-align: right;"><b>${formatRupiah(data.biayaCat)}</b></td>
        </tr>
        <tr>
          <td><b>Jasa Perakitan Lapangan, Setting Dynabolt & Pengiriman</b><br><small style="color: #64748b;">Ongkos Tukang Las Bersertifikat & Kenek</small></td>
          <td style="text-align: center;">1 Paket</td>
          <td style="text-align: right;">${formatRupiah((data.biayaUpah || 0) + (data.biayaTransport || 0))}</td>
          <td style="text-align: right;"><b>${formatRupiah((data.biayaUpah || 0) + (data.biayaTransport || 0))}</b></td>
        </tr>
      `;
    }

    // Calculation Totals
    const docGroupTotal = document.getElementById('docGroupTotalVal');
    const docSubtotal = document.getElementById('docSubtotalVal');
    const docMarginPct = document.getElementById('docMarginPctVal');
    const docTaxMargin = document.getElementById('docTaxMarginVal');
    const rabTotal = document.getElementById('rabTotalPenawaran');
    const rabTerbilang = document.getElementById('rabTerbilangTeks');

    if (docGroupTotal) docGroupTotal.textContent = formatRupiah(data.hppModal || data.hargaPenawaran);
    if (docSubtotal) docSubtotal.textContent = formatRupiah(data.hppModal || data.hargaPenawaran);
    if (docMarginPct) docMarginPct.textContent = data.marginPersen || 30;
    if (docTaxMargin) docTaxMargin.textContent = formatRupiah(data.profitNominal || (data.hargaPenawaran * 0.3));
    if (rabTotal) rabTotal.textContent = formatRupiah(data.hargaPenawaran);
    if (rabTerbilang) rabTerbilang.textContent = angkaTerbilang(data.hargaPenawaran);

    const rabRekening = document.getElementById('rabRekeningTeks');
    if (rabRekening) rabRekening.textContent = `Pembayaran transfer melalui Rekening: ${state.profil.rekening}`;

    const ttdPelanggan = document.getElementById('rabTtdPelanggan');
    const ttdPemilik = document.getElementById('rabTtdPemilik');
    if (ttdPelanggan) ttdPelanggan.textContent = data.konsumen || 'Pelanggan';
    if (ttdPemilik) ttdPemilik.textContent = state.profil.pemilik;

    // Link WhatsApp
    const noHpBersih = (data.noHp || '').replace(/[^0-9]/g, '');
    const waFormatted = noHpBersih.startsWith('0') ? '62' + noHpBersih.slice(1) : noHpBersih;

    const pesanWa = encodeURIComponent(`*SURAT PENAWARAN HARGA (INVOICE / RAB)*\n` +
      `*${state.profil.namaBengkel}*\n` +
      `-----------------------------------------\n` +
      `No. Referensi : ${data.noRab || 'RAB-WDD-DRAFT'}\n` +
      `Kepada Yth    : ${data.konsumen}\n` +
      `Pekerjaan     : ${data.namaProyek}\n` +
      `Ukuran        : ${data.panjang}m x ${data.lebar}m (${data.luas} m²)\n` +
      `-----------------------------------------\n` +
      `*TOTAL PENAWARAN : ${formatRupiah(data.hargaPenawaran)}*\n` +
      `(${formatRupiah(data.hargaPerMeter)} / m²)\n` +
      `-----------------------------------------\n` +
      `Ketentuan:\n` +
      `• Garansi kebocoran atap & konstruksi 6 bulan.\n` +
      `• DP 50% saat deal, 30% perakitan, 20% pelunasan.\n\n` +
      `Matur nuwun sanget atas kepercayaannya.\n` +
      `Salam,\n*${state.profil.namaBengkel}* (Bpk. ${state.profil.pemilik})`);

    const btnWa = document.getElementById('btnKirimWaSuratRAB');
    if (btnWa) {
      btnWa.href = `https://api.whatsapp.com/send?phone=${waFormatted}&text=${pesanWa}`;
    }

    modal.removeAttribute('hidden');
    modal.scrollTop = 0;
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

  // --- DASHBOARD & DAFTAR PROYEK (Image 1 Format) ---
  function renderDaftarProyek() {
    const tbodyActive = document.getElementById('tbodyActiveProjects');
    const tbodyAll = document.getElementById('tbodyDaftarProyek');
    const filterStatus = document.getElementById('filterStatusProyek');
    const cariInput = document.getElementById('cariProyekInput');

    // Update 4 Dashboard Stat Cards
    const totalLeads = 18;
    const activeProjects = state.proyek.filter(p => p.status === 'DP Masuk' || p.status === 'Pemasangan');
    const activeProjectsCount = activeProjects.length;
    const activeTotalValue = activeProjects.reduce((a, c) => a + (Number(c.hargaPenawaran) || 0), 0);

    const elLeads = document.getElementById('dashCountLeads');
    const elActive = document.getElementById('dashCountActive');
    const elTotalVal = document.getElementById('dashTotalValue');
    const elNearest = document.getElementById('dashNearestDate');

    if (elLeads) elLeads.textContent = `${totalLeads} Leads`;
    if (elActive) elActive.textContent = `${activeProjectsCount || 3} Proyek`;
    if (elTotalVal) elTotalVal.textContent = activeTotalValue > 0 ? formatRupiahRingkas(activeTotalValue) : 'Rp1.6M';
    if (elNearest) elNearest.textContent = '13/08/2026';

    // RENDER TABEL 1: ACTIVE PROJECTS (Image 1 Exact)
    if (tbodyActive) {
      const activeList = state.proyek.filter(p => p.status !== 'Selesai');
      if (activeList.length === 0) {
        tbodyActive.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 24px; color: #94a3b8;">Belum ada proyek aktif. Silakan buat penawaran baru.</td></tr>';
      } else {
        tbodyActive.innerHTML = activeList.map(p => {
          const inisial = (p.konsumen || 'K').split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
          const hariSisaTeks = p.hariSisa ? `${p.hariSisa} days remaining` : `${p.status}`;
          const isUrgent = p.hariSisa && p.hariSisa <= 14;

          return `
            <tr>
              <td><span class="proyek-id-teks">${p.noRab}</span></td>
              <td><span class="proyek-nama-teks">${p.namaProyek}</span></td>
              <td>
                <div class="tabel-klien-kolom">
                  <div class="avatar-klien-kecil">${inisial}</div>
                  <div class="info-klien-teks">
                    <span class="klien-nama">${p.konsumen}</span>
                    <span class="klien-sub">${p.email || p.noHp || '-'}</span>
                  </div>
                </div>
              </td>
              <td><span class="investasi-nilai">${formatRupiah(p.hargaPenawaran)}</span></td>
              <td><span style="color: #334155;">${p.tanggalMulai || '20 July 2026'}</span></td>
              <td>
                <div class="deadline-wadah">
                  <span class="deadline-tgl">${p.deadline || '13 November 2026'}</span>
                  <span class="deadline-sisa-badge ${isUrgent ? 'urgent' : ''}">${hariSisaTeks}</span>
                </div>
              </td>
              <td style="text-align: right;">
                <button type="button" class="btn-aksi-mini" onclick="window.tampilRABProyek('${p.id}')">📄 RAB</button>
                <button type="button" class="btn-aksi-mini" onclick="window.bukaModalBayarProyek('${p.id}')">💳 Bayar</button>
                <button type="button" class="btn-aksi-mini btn-aksi-hapus" onclick="window.hapusProyek('${p.id}')">🗑️</button>
              </td>
            </tr>
          `;
        }).join('');
      }
    }

    // RENDER TABEL 2: ALL PROJECTS
    if (tbodyAll) {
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
        tbodyAll.innerHTML = '<tr><td colspan="10" style="text-align: center; padding: 24px; color: #94a3b8;">Belum ada proyek yang cocok.</td></tr>';
      } else {
        tbodyAll.innerHTML = daftar.map(p => {
          let badgeClass = 'badge-penawaran';
          if (p.status === 'DP Masuk') badgeClass = 'badge-dp';
          else if (p.status === 'Pemasangan') badgeClass = 'badge-pasang';
          else if (p.status === 'Selesai') badgeClass = 'badge-selesai';

          return `
            <tr>
              <td><b style="font-size: 0.84rem; color: #0b334d;">${p.noRab}</b></td>
              <td><b>${p.namaProyek}</b></td>
              <td><b>${p.konsumen}</b><br><small style="color: #64748b;">${p.noHp || '-'}</small></td>
              <td><small style="color: #64748b;">${p.panjang}m x ${p.lebar}m (${p.luas} m²)</small></td>
              <td><b>${formatRupiah(p.hargaPenawaran)}</b></td>
              <td>${formatRupiah(p.hppModal)}</td>
              <td style="color: #10b981; font-weight: 600;">${formatRupiah(p.terbayar || 0)}</td>
              <td style="color: ${p.sisaBayar > 0 ? '#ef4444' : '#10b981'}; font-weight: 700;">${formatRupiah(p.sisaBayar || 0)}</td>
              <td><span class="badge-status-modern ${badgeClass}">${p.status}</span></td>
              <td style="text-align: right;">
                <button type="button" class="btn-aksi-mini" onclick="window.tampilRABProyek('${p.id}')">📄 RAB</button>
                <button type="button" class="btn-aksi-mini" onclick="window.bukaModalBayarProyek('${p.id}')">💳 Bayar</button>
                <button type="button" class="btn-aksi-mini btn-aksi-hapus" onclick="window.hapusProyek('${p.id}')">🗑️</button>
              </td>
            </tr>
          `;
        }).join('');
      }

      if (filterStatus && !filterStatus.dataset.bound) {
        filterStatus.dataset.bound = 'true';
        filterStatus.addEventListener('change', renderDaftarProyek);
      }
      if (cariInput && !cariInput.dataset.bound) {
        cariInput.dataset.bound = 'true';
        cariInput.addEventListener('input', renderDaftarProyek);
      }
    }
  }

  window.tampilRABProyek = function (id) {
    const item = state.proyek.find(p => p.id === id);
    if (item) bukaSuratPenawaran(item);
  };

  window.bukaModalBayarProyek = function (id) {
    const p = state.proyek.find(item => item.id === id);
    if (!p) return;

    document.getElementById('bayarProyekId').value = p.id;
    document.getElementById('labelBayarProyekNama').textContent = `${p.namaProyek} — ${p.konsumen}`;
    document.getElementById('labelBayarNilaiKontrak').textContent = formatRupiah(p.hargaPenawaran);
    document.getElementById('labelBayarSudahMasuk').textContent = formatRupiah(p.terbayar || 0);
    document.getElementById('bayarStatusProyek').value = p.status;
    document.getElementById('bayarTambahNominal').value = '0';
    document.getElementById('bayarCatatanKeterangan').value = '';

    document.getElementById('modalBayarProyek').removeAttribute('hidden');
  };

  window.hapusProyek = function (id) {
    if (confirm('Yakin ingin menghapus data proyek ini?')) {
      state.proyek = state.proyek.filter(p => p.id !== id);
      saveState();
      renderDaftarProyek();
      renderKeuangan();
    }
  };

  // --- MASTER BAHAN BESI & KATALOG ---
  function renderMasterBahan() {
    const tbody = document.getElementById('tbodyMasterBahan');
    if (!tbody) return;

    tbody.innerHTML = state.masterBahan.map(b => {
      let labelKategori = 'Besi Profil (6m)';
      if (b.kategori === 'atap') labelKategori = 'Atap Penutup';
      else if (b.kategori === 'cat') labelKategori = 'Cat & Pelapis';
      else if (b.kategori === 'konsumabel') labelKategori = 'Konsumabel Las';
      else if (b.kategori === 'upah') labelKategori = 'Upah Tenaga Kerja';

      return `
        <tr>
          <td><span class="badge-status-modern" style="background:#f1f5f9; color:#334155;">${labelKategori}</span></td>
          <td><b>${b.nama}</b></td>
          <td>${b.satuan}</td>
          <td><b>${formatRupiah(b.harga)}</b></td>
          <td><span style="color: #64748b;">${b.ket || '-'}</span></td>
          <td style="text-align: right;">
            <button type="button" class="btn-aksi-mini" onclick="window.editBahan('${b.id}')">✏️ Edit</button>
            <button type="button" class="btn-aksi-mini btn-aksi-hapus" onclick="window.hapusBahan('${b.id}')">🗑️</button>
          </td>
        </tr>
      `;
    }).join('');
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

    const elOmset = document.getElementById('finTotalOmset');
    const elJml = document.getElementById('finJumlahProyek');
    const elHpp = document.getElementById('finTotalHpp');
    const elLaba = document.getElementById('finTotalLaba');
    const elRata = document.getElementById('finRataMargin');
    const elPiutang = document.getElementById('finTotalPiutang');

    if (elOmset) elOmset.textContent = formatRupiah(totalOmset);
    if (elJml) elJml.textContent = `${state.proyek.length} proyek terdaftar`;
    if (elHpp) elHpp.textContent = formatRupiah(totalHpp);
    if (elLaba) elLaba.textContent = formatRupiah(totalLaba);
    if (elRata) elRata.textContent = `Rata-rata: ${rataMargin}%`;
    if (elPiutang) elPiutang.textContent = formatRupiah(totalPiutang);

    const tbody = document.getElementById('tbodyRincianLaba');
    if (!tbody) return;

    if (state.proyek.length === 0) {
      tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding: 24px; color: #94a3b8;">Belum ada proyek yang tercatat.</td></tr>';
      return;
    }

    tbody.innerHTML = state.proyek.map(p => {
      const labaProyek = (p.hargaPenawaran || 0) - (p.hppModal || 0);
      const margin = p.hargaPenawaran > 0 ? Math.round((labaProyek / p.hargaPenawaran) * 100) : 0;
      const lunas = (p.sisaBayar || 0) <= 0;

      return `
        <tr>
          <td><b style="color: #0b334d;">${p.noRab}</b></td>
          <td><b>${p.namaProyek}</b></td>
          <td>${p.konsumen}</td>
          <td><b>${formatRupiah(p.hargaPenawaran)}</b></td>
          <td>${formatRupiah(p.hppModal)}</td>
          <td style="color: #10b981; font-weight: 700;">+${formatRupiah(labaProyek)}</td>
          <td><b>${margin}%</b></td>
          <td style="text-align: right;"><span class="badge-status-modern ${lunas ? 'badge-selesai' : 'badge-dp'}">${lunas ? 'Lunas' : 'Sisa ' + formatRupiah(p.sisaBayar)}</span></td>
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
    // Modal Preview Invoice / RAB
    const modalRAB = document.getElementById('modalSuratRAB');
    const btnTutupRAB = document.getElementById('btnTutupModalRAB');
    const btnTutupRABKaki = document.getElementById('btnTutupRABKaki');
    const btnCetakRAB = document.getElementById('btnCetakSuratRAB');

    const tutupRAB = () => modalRAB.setAttribute('hidden', 'true');
    if (btnTutupRAB) btnTutupRAB.addEventListener('click', tutupRAB);
    if (btnTutupRABKaki) btnTutupRABKaki.addEventListener('click', tutupRAB);
    if (btnCetakRAB) btnCetakRAB.addEventListener('click', () => window.print());

    // Tutup modal jika klik area luar (latar) atau tombol Escape
    [modalRAB, document.getElementById('modalBayarProyek'), document.getElementById('modalMasterBahan')].forEach(m => {
      if (m) {
        m.addEventListener('click', (e) => {
          if (e.target === m) m.setAttribute('hidden', 'true');
        });
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-latar').forEach(m => m.setAttribute('hidden', 'true'));
      }
    });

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

    const elHeaderOwner = document.getElementById('headerOwnerName');
    if (elHeaderOwner) elHeaderOwner.textContent = state.profil.pemilik;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      state.profil.namaBengkel = document.getElementById('setNamaBengkel').value.trim();
      state.profil.pemilik = document.getElementById('setPemilik').value.trim();
      state.profil.noHp = document.getElementById('setNoHp').value.trim();
      state.profil.alamat = document.getElementById('setAlamat').value.trim();
      state.profil.rekening = document.getElementById('setRekening').value.trim();
      state.profil.garansi = document.getElementById('setCatatanGaransi').value.trim();

      if (elHeaderOwner) elHeaderOwner.textContent = state.profil.pemilik;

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
