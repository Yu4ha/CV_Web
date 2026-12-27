/* Tombol bahasa EN / ID. HTML asli = bahasa Inggris. */
(() => {
  const $$ = (s) => [...document.querySelectorAll(s)];
  let undo = [];

  // Teks biasa: ganti text node pertama (ikon/span tetap aman). Ada tag: ganti innerHTML.
  function set(el, val) {
    if (!el || val == null) return;
    if (val.includes('<')) {
      const old = el.innerHTML;
      el.innerHTML = val;
      undo.push(() => (el.innerHTML = old));
      return;
    }
    const node = [...el.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
    if (!node) return;
    const old = node.textContent;
    node.textContent = old.match(/^\s*/)[0] + val + old.match(/\s*$/)[0];
    undo.push(() => (node.textContent = old));
  }
  const all = (sel, vals) => $$(sel).forEach((el, i) => set(el, vals[i]));

  const ID = {
    '.topnav a': ['Ringkasan', 'Pendidikan', 'Keahlian Teknis', 'Kemampuan Personal', 'Pengalaman', 'Proyek', 'Sertifikat'],
    '.status-chip': ['Terbuka untuk posisi junior developer'],
    '.hero-pitch': ['Saya senang memecahkan masalah nyata lewat kode, mulai dari perangkat keras, sistem, hingga basis data.'],
    '.hero-tags li': ['Lulusan Informatika', 'Perakit full-stack', 'Hobi ngoprek IoT', 'Andalan urusan IT'],
    '.hero-actions a': ['Lihat proyek', 'Hubungi saya'],
    '.section-head h2': ['Ringkasan Profesional', 'Pendidikan', 'Keahlian Teknis', 'Kemampuan Personal', 'Pengalaman Kerja', 'Proyek', 'Sertifikat Kompetensi'],
    '.summary-text': ['Lulusan Teknik Informatika (IPK 3,67/4,00) yang berpengalaman langsung dalam pengembangan web full-stack dan IoT. Telah membangun tujuh proyek yang mencakup aplikasi web, serverless, desktop, widget Linux, serta embedded/IoT menggunakan JavaScript, TypeScript, Rust, PHP, dan QML, dengan PostgreSQL, SQLite, dan Cloudflare D1 sebagai lapisan data. Beberapa di antaranya adalah dasbor rapor sekolah berbantuan AI, sistem penimbangan bayi berbasis IoT secara real-time untuk posyandu, serta dua aplikasi serverless di Cloudflare Workers: pemantau uptime dan pelacak status servis. Terbiasa menangani proyek dari awal sampai akhir, mulai dari perangkat keras, backend, hingga UI. Juga menangani masalah teknis di lapangan sebagai IT support lepas.'],
    '#education .record-sub': ['Sarjana Komputer (Teknik Informatika)'],
    '#education .record-desc': ['IPK: 3,67/4,00'],
    '.skill-card span': ['Pengembangan Web Full-Stack', 'REST API', 'Pengembangan Aplikasi Desktop', 'IoT / Embedded', 'Troubleshooting Sistem', 'Backup & Pemulihan Data'],
    '.chip-list li': ['Cepat Belajar', 'Mudah Beradaptasi', 'Pemecahan Masalah', 'Komunikasi Efektif', 'Kerja Sama Tim', 'Manajemen Waktu'],
    '#work .record-title': ['Spesialis IT Support & Troubleshooting (Freelance)'],
    '#work .record-sub': ['Beberapa Perusahaan'],
    '#work .record-list li': [
      'Mengatasi masalah boot loop kritis pada PC kantor di dua perusahaan',
      'Menyelesaikan backup dan pemulihan data tanpa ada data yang hilang',
      'Melakukan instal ulang bersih sistem operasi yang selesai di hari yang sama',
      'Memberikan dukungan pascainstalasi dan pelatihan pengguna'
    ],
    '.section-intro': ['Proyek unggulan: perangkat keras, web, dan AI, dari hulu ke hilir'],
    '.project-title': [
      '📊 Aplikasi Rekap Nilai & Kelulusan Siswa',
      '👶 SAKIA | Sistem KMS Digital (Timbangan Bayi IoT)',
      '🏷️ Aplikasi Absensi Berbasis RFID',
      '🛢️ Sistem Informasi Pangkalan LPG (Kasir & Stok)',
      '📡 Pemantau Uptime & Halaman Status',
      '🧩 Mirai Widgets untuk KDE Plasma 6',
      '🔧 BeresBelom | Pelacak Status Servis'
    ],
    '.ai-chip': ['+ ASISTEN AI'],
    '.project-media-caption': [
      'Dasbor utama – peringkat siswa serta filter kelas/semester',
      'Panel perangkat – data bayi real-time dan kode QR untuk aplikasi KIA Digital',
      'Tabel absensi – cari data berdasarkan NIM',
      'Halaman depan – Pangkalan Suparman, pengelolaan stok dan transaksi LPG',
      'Halaman status – tiap situs ditampilkan sebagai unsur tabel periodik',
      'Menu aplikasi kustom (atas) dan widget panel yang diperbesar (bawah)',
      'Halaman admin – antrean servis dan jumlah per status'
    ],
    '.project-body .record-list li': [
      // 1
      'Dasbor web bagi guru untuk mengelola data siswa, mata pelajaran, nilai akademik dan psikomotorik, penilaian sikap, serta kehadiran harian',
      'Otomatis menghitung peringkat kelas, ketuntasan tiap mata pelajaran, kenaikan kelas, dan kelulusan',
      'Mencetak rekap nilai dan laporan kelulusan',
      'Dilengkapi asisten AI yang menjawab berdasarkan data asli di database. Guru bisa bertanya dengan bahasa sehari-hari soal data siswa, nilai, skor psikomotorik dan sikap, statistik kehadiran, peringkat, serta rekap kelulusan',
      // 2
      'Timbangan pintar untuk posyandu yang mengukur berat dan tinggi badan bayi serta balita, lalu mengirim datanya ke sistem secara real-time',
      'Server langsung menghitung status gizi begitu data pengukuran masuk',
      'Dasbor kader menampilkan data bayi terbaru dan membuat kode QR yang bisa dipindai orang tua lewat aplikasi KIA Digital',
      'Aplikasi mobile khusus dengan login terverifikasi email, tempat orang tua melihat riwayat pertumbuhan dan status gizi terkini anaknya',
      // 3
      'Aplikasi desktop yang mencatat kehadiran mahasiswa secara otomatis dengan kartu RFID',
      'Cukup tempelkan kartu ke reader, jam masuk dan pulang tercatat tanpa input manual',
      'Data absensi tersusun rapi dan bisa dicari berdasarkan NIM',
      'Rekap kehadiran mahasiswa bisa langsung diunduh dari aplikasi',
      // 4
      'Dasbor stok real-time (tabung isi dan kosong) dengan grafik penjualan serta peringatan otomatis saat stok menipis atau habis',
      'Hak akses berbasis peran: admin mengatur harga dan laporan laba, sedangkan kasir hanya menangani transaksi harian',
      'Transaksi penjualan dan restok otomatis memperbarui stok tabung isi dan kosong',
      'Keanggotaan pengecer dengan kartu kode QR, divalidasi lewat pemindaian webcam di halaman kasir',
      'Kontrol fisik tabung dan validasi kuota gas subsidi 3 kg untuk pelanggan rumah tangga',
      'Laporan penjualan, riwayat stok, dan laba rugi bisa diunduh dalam format PDF atau Excel',
      // 5
      'Pemantau serverless yang memeriksa banyak situs setiap lima menit',
      'Mengirim peringatan email setelah tiga kali gagal berturut-turut untuk menekan alarm palsu, plus notifikasi saat situs pulih',
      'Halaman status responsif berisi uptime 24 jam dan 7 hari, waktu respons, serta insiden terakhir',
      'Menerapkan validasi input, prepared statement, HTML escaping, Content Security Policy, dan unit test',
      // 6
      'Tujuh add-on kustom untuk desktop KDE di Linux yang memperluas fungsi taskbar dan menu aplikasinya',
      'Peluncur aplikasi dengan pencarian, kalender, jadwal salat, dan status CPU/RAM',
      'Indikator panel untuk tanggal, jam, baterai, dan jaringan dengan gaya yang bisa diatur',
      // 7
      'Aplikasi serverless bagi bengkel servis untuk mencatat perangkat masuk dan memperbarui status perbaikan',
      'Pelanggan cukup pindai kode QR untuk mengecek progres tanpa perlu login',
      'Pencarian, filter status, dan paginasi untuk antrean servis',
      'Pembatasan percobaan login, pemeriksaan origin anti-CSRF, prepared statement, HTML escaping, Content Security Policy, dan pengujian otomatis'
    ],
    '.eyebrow': ['ARSIP PROYEK / 2026'],
    '.project-empty h3': ['Proyek & Karya'],
    '.archive-status': ['MASIH DIRACIK'],
    '.terminal-muted': ['Belum ada proyek publik... untuk saat ini.'],
    '.terminal-message': ['Yang seru-seru masih digodok... mungkin. Doain aja terus, everynyan! ฅ^•ﻌ•^ฅ'],
    '.empty-footer span': ['IDE: <strong>KEBANYAKAN</strong>', 'RILIS PUBLIK: <strong>SEGERA HADIR™</strong>'],
    '.developer-signature > span:last-child': ['Developer ramah di lingkungan Anda, <strong>Yu4ha</strong>! <em>Tetap keren, gaes!</em>'],
    '.gallery figcaption': ['AI Praktis untuk Produktivitas – Dicoding', 'Belajar Dasar Pemrograman Web – Dicoding', 'Sertifikat Bahasa Inggris EF SET – EF Standard English Test'],
    '.verified-note': ['Sertifikat kompetensi terverifikasi – diperoleh lewat proyek nyata dan pelatihan profesional'],
    '.footer span': ['Bekasi, Indonesia', 'Lulusan Teknik Informatika · Terbuka untuk posisi junior developer']
  };

  const MONTHS = { January: 'Januari', February: 'Februari', March: 'Maret', May: 'Mei', June: 'Juni', July: 'Juli', August: 'Agustus', October: 'Oktober', December: 'Desember' };

  const style = document.createElement('style');
  style.textContent = `
    .lang-switch{display:inline-flex;flex:none;gap:2px;margin-left:12px;padding:3px;border:1px solid #334155;border-radius:999px}
    .lang-switch button{font:700 12px 'JetBrains Mono',monospace;padding:5px 10px;border:0;border-radius:999px;background:none;color:#94a3b8;cursor:pointer}
    .lang-switch button[aria-pressed="true"]{background:#e2e8f0;color:#0b1120}
    .lang-switch button:focus-visible{outline:2px solid #60a5fa;outline-offset:2px}`;
  document.head.appendChild(style);

  const box = document.createElement('div');
  box.className = 'lang-switch';
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', 'Language / Bahasa');
  box.innerHTML = '<button type="button" data-lang="en">EN</button><button type="button" data-lang="id">ID</button>';
  document.querySelector('.topbar-inner').appendChild(box);

  function apply(lang) {
    undo.reverse().forEach((f) => f());
    undo = [];
    if (lang === 'id') {
      Object.entries(ID).forEach(([sel, vals]) => all(sel, vals));
      $$('.record-date').forEach((el) =>
        set(el, el.textContent.trim().replace('Graduated', 'Lulus').replace(/[A-Z][a-z]+/g, (w) => MONTHS[w] || w))
      );
      $$('.term-body .c-green').forEach((el) => {
        if (el.textContent.includes('Informatics')) set(el, "'Teknik Informatika (Lulus)'");
      });
      const title = document.title;
      document.title = 'YUDHA DARMAWAN · Developer Full-Stack & IoT';
      undo.push(() => (document.title = title));
    }
    document.documentElement.lang = lang;
    box.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  box.addEventListener('click', (e) => e.target.dataset.lang && apply(e.target.dataset.lang));

  // Urutan: ?lang=id di URL, pilihan tersimpan, lalu Inggris.
  let saved;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  apply((new URLSearchParams(location.search).get('lang') || saved) === 'id' ? 'id' : 'en');
})();
